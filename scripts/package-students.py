"""Đồng bộ ba gói phân công và kiểm tra SHA-256 từng tệp."""
import argparse
import hashlib
import json
import shutil
import subprocess
import sys
import zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STUDENTS = {
    'SV1_TranAnhTai_2551271212': ('Tài', 'khách, học sinh, ảnh tư liệu và responsive'),
    'SV2_PhanTatQuan_2551271203': ('Quân', 'giáo viên, API, dữ liệu và biên soạn học liệu'),
    'SV3_HaDucManh_2551271180': ('Mạnh', 'quản trị, trang chung, nền tảng, kiểm thử và phát hành'),
}
SV1, SV2, SV3 = STUDENTS
STUDENT_MODULES = {'causality', 'curriculum', 'dates', 'gallery', 'home', 'lessons',
                   'quiz', 'register', 'scoring', 'student', 'submission', 'timeline', 'visitor'}
TEACHER_MODULES = {'ai-assistant', 'assistant', 'event-options', 'manage'}

def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT).decode('utf-8').strip()

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def owner(name):
    # Phân công từ đường dẫn nguồn, không kế thừa lỗi của lần chia cũ.
    module = Path(name).stem if name.startswith('js/modules/') else ''
    if name.startswith(('assets/images/', 'scripts/media', 'pages/student-', 'pages/visitor-')) or name in {
        'index.html', 'pages/register.html', 'js/photos.js', 'css/responsive.css',
        'css/sv1-visitor-student.css', 'assets/data/image-manifest.json',
        'assets/data/event-images.json', 'assets/data/exhibit-manifest.json',
        'docs/image-attributions.md', 'scripts/check-images.py', 'scripts/check-images.mjs'
    } or module in STUDENT_MODULES:
        return SV1
    if name.startswith(('assets/data/', 'scripts/course', 'pages/teacher-')) or name in {
        'scripts/build-curriculum.mjs', 'db.json', 'js/api.js',
        'css/sv2-teacher.css', 'docs/learning-sources.md', 'docs/project-proposal.md'
    } or module.startswith('teacher') or module in TEACHER_MODULES:
        return SV2
    return SV3

def verify(destination, files, grouped, revision, branch, source_hash):
    summary = json.loads((destination / 'manifest-upgrade.json').read_text(encoding='utf-8'))
    if (summary.get('revision'), summary.get('branch'), summary.get('sourceTreeSha256')) != (revision, branch, source_hash):
        raise SystemExit('Gói chưa đồng bộ với phiên bản nguồn hiện tại.')
    seen = set()
    for student, names in grouped.items():
        folder, archive = destination / student, destination / (student + '.zip')
        code = folder / 'code'
        actual = {p.relative_to(code).as_posix() for p in code.rglob('*') if p.is_file()}
        if actual != set(names) or seen.intersection(actual):
            raise SystemExit('Gói thiếu, dư hoặc trùng tệp: ' + student)
        seen.update(actual)
        manifest = json.loads((folder / 'manifest.json').read_text(encoding='utf-8'))
        expected = [{'path': n, 'sha256': digest(ROOT / n), 'bytes': (ROOT / n).stat().st_size} for n in names]
        metadata = (manifest.get('student'), manifest.get('revision'), manifest.get('branch'),
                    manifest.get('sourceTreeSha256'), manifest.get('count'), manifest.get('responsibility'))
        if manifest['files'] != expected or metadata != (student, revision, branch, source_hash, len(names), STUDENTS[student][1]):
            raise SystemExit('Manifest không khớp nguồn: ' + student)
        entry = next(x for x in summary['packages'] if x['student'] == student)
        if digest(archive) != entry['sha256'] or len(names) != entry['files']:
            raise SystemExit('Sai checksum ZIP: ' + student)
        with zipfile.ZipFile(archive) as bundle:
            paths = [p for p in folder.rglob('*') if p.is_file()]
            expected_names = {p.relative_to(destination).as_posix() for p in paths}
            if bundle.testzip() or set(bundle.namelist()) != expected_names or len(bundle.namelist()) != len(paths):
                raise SystemExit('ZIP lỗi, thiếu, dư hoặc trùng mục: ' + student)
            for path in paths:
                if bundle.read(path.relative_to(destination).as_posix()) != path.read_bytes():
                    raise SystemExit('ZIP khác bản giải nén: ' + str(path))
        for record in expected:
            if digest(code / record['path']) != record['sha256']:
                raise SystemExit('Mã trong gói khác nguồn: ' + record['path'])
        print(student, len(names), 'tệp · đúng phạm vi, thư mục, ZIP và SHA-256')
    if seen != set(files) or summary['totalFiles'] != len(files):
        raise SystemExit('Ba gói không phủ đúng toàn bộ nguồn.')

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--destination', type=Path, default=ROOT.parent / 'BTL09_CHIA_3_SV')
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--plan', action='store_true', help='Chỉ kiểm kê phạm vi, không ghi gói.')
    mode.add_argument('--check', action='store_true', help='Đối chiếu gói với nguồn, không ghi gói.')
    args = parser.parse_args()
    destination = args.destination.resolve()
    if not destination.is_dir() or destination == ROOT or ROOT in destination.parents:
        raise SystemExit('Cần thư mục phân công hiện có nằm ngoài kho nguồn.')
    for student in STUDENTS:
        code = destination / student / 'code'
        if not code.is_dir():
            raise SystemExit('Thiếu thư mục gói: ' + str(code))
    files = sorted(set(git('ls-files', '-z', '--cached', '--others', '--exclude-standard').split('\0')))
    files = [name for name in files if name and (ROOT / name).is_file()]
    revision, branch = git('rev-parse', 'HEAD'), git('branch', '--show-current')
    if len({name.casefold() for name in files}) != len(files):
        raise SystemExit('Tên tệp trùng khi không phân biệt hoa thường.')
    source_hash = hashlib.sha256(''.join(name + '\0' + digest(ROOT / name) + '\n' for name in files).encode('utf-8')).hexdigest()
    dirty = bool(git('status', '--porcelain'))
    grouped = {student: [] for student in STUDENTS}
    for name in files:
        grouped[owner(name)].append(name)
    for student, count in zip(STUDENTS, (8, 5, 10)):
        if sum(name.endswith('.html') for name in grouped[student]) != count:
            raise SystemExit('Sai số trang theo vai trò: ' + student)
    if args.plan:
        print(json.dumps({'revision': revision, 'branch': branch, 'workingTreeDirty': dirty,
                          'totalFiles': len(files), 'sourceTreeSha256': source_hash,
                          'packages': {s: {'responsibility': STUDENTS[s][1], 'files': len(n)} for s, n in grouped.items()}}, ensure_ascii=False, indent=2))
        return
    if args.check:
        verify(destination, files, grouped, revision, branch, source_hash)
        return
    # Giữ nguyên bản phân phối trước, gồm cả các sửa riêng bên ngoài kho nguồn.
    backup = destination / '_history' / datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
    backup.mkdir(parents=True)
    for student in STUDENTS:
        shutil.copytree(destination / student, backup / student)
        archive = destination / (student + '.zip')
        if archive.is_file():
            shutil.copy2(archive, backup / archive.name)
    for name in ('manifest-upgrade.json', 'TONG_QUAN_PHAN_CONG_VA_THU_TU_MERGE.md'):
        if (destination / name).is_file():
            shutil.copy2(destination / name, backup / name)
    combined = []
    for student, (person, responsibility) in STUDENTS.items():
        folder = destination / student
        code = folder / 'code'
        names = grouped[student]
        # Chỉ bỏ bản sao phân phối không còn tồn tại trong kho nguồn.
        for target in code.rglob('*'):
            if target.is_file() and target.relative_to(code).as_posix() not in names:
                target.resolve().relative_to(code.resolve())
                target.unlink()
        records = []
        for name in names:
            source, target = ROOT / name, code / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(source.read_bytes())
            expected = digest(source)
            if digest(target) != expected:
                raise SystemExit('Sai checksum: ' + name)
            records.append({'path': name, 'sha256': expected, 'bytes': source.stat().st_size})
        manifest = {
            'student': student, 'responsibility': responsibility, 'branch': branch,
            'revision': revision, 'generatedAt': datetime.now(timezone.utc).isoformat(),
            'sourceTreeSha256': source_hash, 'workingTreeDirty': dirty,
            'count': len(records), 'files': records
        }
        (folder / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        guide = next(folder.glob('HUONG_DAN_COMMIT_*.md'))
        personal_branch = {SV1: 'feature/sv1-student-visitor', SV2: 'feature/sv2-teacher-api', SV3: 'feature/sv3-admin-foundation'}[student]
        text = '# ' + student[:3] + ' · ' + person + ' · ' + student.split('_')[-1] + '\n\n'
        text += '**' + responsibility.capitalize() + '** · ' + str(len(records)) + ' tệp.\n\n'
        text += 'Nhánh cá nhân `' + personal_branch + '` → `dev`. Thứ tự tích hợp: **SV3 → SV2 → SV1 → kiểm thử dev → PR dev vào main**.\n\n'
        text += '## Phiên bản bàn giao\n\nGói được đồng bộ từ `' + branch + '` tại `' + revision + '`. '
        text += 'Danh sách ' + str(len(records)) + ' tệp và SHA-256 ở `manifest.json`. '
        text += 'Đây là phần mã phụ trách của ' + person + '; ghép cả ba gói theo đúng đường dẫn trong `code/` để chạy. '
        text += 'SHA-256 cây nguồn: `' + source_hash + '`. Có thay đổi chưa commit khi chụp: `' + str(dirty).lower() + '`.\n\n'
        text += '## Làm việc trên nhánh cá nhân\n\n'
        text += '1. Dùng bản clone sạch và tài khoản GitHub cá nhân. Đồng bộ `dev`, tạo nhánh `' + personal_branch + '`.\n'
        text += '2. Đọc danh sách tệp bên dưới; đối chiếu các thay đổi mới trên `dev` trước khi chép để giữ công việc của nhóm.\n'
        text += '3. Chép nội dung `code/` vào thư mục clone, giữ nguyên đường dẫn và tệp ẩn. Hướng dẫn và manifest ngoài `code/` là hồ sơ bàn giao.\n'
        text += '4. Tự đọc, sửa và thử phần được giao; xem `git diff`, chọn commit theo công việc thực tế và khai báo trợ giúp của AI.\n'
        text += '5. Đẩy nhánh bằng tài khoản cá nhân, mở PR vào `dev`; một thành viên khác review trước khi hợp nhất.\n\n'
        text += 'Không tự xóa tệp ngoài danh sách. Các bản phân phối trước, gồm hướng dẫn và sửa riêng, được giữ tại `_history/` bên ngoài kho nguồn.\n\n'
        text += '## Kiểm tra bản ghép\n\n'
        text += 'Bản nâng cấp có cây bài học ba khối, bốn cấp ôn tập và ảnh tư liệu lưu cục bộ. '
        text += 'Sau khi ghép: `npm ci`, `npm run check`, `npm start`; mở `http://127.0.0.1:8080`. '
        text += 'Các bộ đề 2021–2024 và đề tham khảo hiện là tuyển chọn câu đã kiểm chứng, có nút đến bản đầy đủ tại nguồn.\n'
        text += 'Kiểm thử thêm bằng `npm test`, `npm run qa:scroll`, `npm run qa:interaction`. Báo cáo của bản đang chạy nằm trong `test-results/`. Kiểm tra checksum gói bằng `python scripts/package-students.py --check`.\n\n'
        text += '## Đường dẫn phụ trách\n\n'
        text += '\n'.join('- `' + name + '`' for name in names) + '\n'
        guide.write_text(text, encoding='utf-8')
        archive = destination / (student + '.zip')
        temporary = archive.with_suffix('.zip.tmp')
        with zipfile.ZipFile(temporary, 'w', zipfile.ZIP_DEFLATED) as bundle:
            for path in sorted(folder.rglob('*')):
                if path.is_file():
                    bundle.write(path, path.relative_to(destination).as_posix())
        with zipfile.ZipFile(temporary) as bundle:
            if bundle.testzip():
                raise SystemExit('ZIP không hợp lệ: ' + student)
            for record in records:
                stored = bundle.read(student + '/code/' + record['path'])
                if hashlib.sha256(stored).hexdigest() != record['sha256']:
                    raise SystemExit('Sai nội dung ZIP: ' + record['path'])
        temporary.replace(archive)
        combined.append({'student': student, 'files': len(records), 'archive': archive.name, 'sha256': digest(archive)})
        print(student, len(records), 'tệp · ZIP và SHA-256: đạt')
    if sum(item['files'] for item in combined) != len(files):
        raise SystemExit('Phân công không phủ toàn bộ kho nguồn.')
    (destination / 'manifest-upgrade.json').write_text(json.dumps({
        'revision': revision, 'branch': branch, 'sourceTreeSha256': source_hash,
        'workingTreeDirty': dirty, 'totalFiles': len(files), 'packages': combined
    }, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    rows = '\n'.join('| ' + student[:3] + ' · ' + STUDENTS[student][0] + ' | ' + STUDENTS[student][1] + ' | ' + str(len(grouped[student])) + ' | [' + student + '.zip](' + student + '.zip) |' for student in STUDENTS)
    overview = '# BTL-09 · TimeLine · Bàn giao ba phần\n\n'
    overview += '| Thành viên | Phụ trách | Tệp trong code | Gói |\n|---|---|---:|---|\n' + rows + '\n\n'
    overview += 'Tổng cộng **' + str(len(files)) + ' tệp · 23 trang**, không trùng chủ sở hữu. Tài phụ trách khách/học sinh; Quân phụ trách giáo viên; Mạnh phụ trách quản trị và phần dùng chung.\n\n'
    overview += 'Nhánh `' + branch + '`, commit `' + revision + '`. Có thay đổi chưa commit khi chụp: `' + str(dirty).lower() + '`. SHA-256 cây nguồn: `' + source_hash + '`.\n\n'
    overview += 'Giải nén ba ZIP, chép nội dung ba thư mục `code/` vào cùng một thư mục mới, giữ nguyên đường dẫn và tệp ẩn. Mỗi ZIP là một phần; ghép đủ ba phần để chạy. Hướng dẫn và manifest ngoài `code/` là hồ sơ bàn giao.\n\n'
    overview += '```powershell\nnpm ci\nnpm run check\nnpm start\n```\n\nMở `http://127.0.0.1:8080/`. Chạy `npm test` khi kiểm thử bản ghép.\n\n'
    overview += 'Đối chiếu mã nguồn, bản giải nén và ZIP bằng `python scripts/package-students.py --check`; dùng `--destination` khi đặt các gói ở vị trí khác. Mỗi `manifest.json` ghi SHA-256 và số byte từng tệp; `manifest-upgrade.json` ghi checksum ZIP.\n\n'
    overview += 'Thứ tự tích hợp: **SV3 → SV2 → SV1 → kiểm thử dev → PR dev vào main**. Mỗi người tự thử, commit phần thực tế đã làm và khai báo AI; một thành viên khác review trước khi hợp nhất.\n\n'
    overview += '## SHA-256 của ZIP\n\n```text\n' + '\n'.join(item['sha256'] + '  ' + item['archive'] for item in combined) + '\n```\n\n'
    overview += 'Công cụ đã kiểm tra toàn bộ byte của nguồn, bản giải nén và ZIP. Báo cáo giao diện nằm trong `docs/qa-report.md` của bản ghép. Bản phân phối cũ cùng các hướng dẫn và sửa riêng được giữ tại `_history/' + backup.name + '/`; bằng chứng cũ chỉ áp dụng cho phiên bản cũ.\n'
    (destination / 'TONG_QUAN_PHAN_CONG_VA_THU_TU_MERGE.md').write_text(overview, encoding='utf-8')
    verify(destination, files, grouped, revision, branch, source_hash)
    print('Bản phân phối trước được giữ tại:', backup)

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
    main()
