"""Verify/rebuild the local Commons photo library. Requires Pillow; downloads use requests.

python scripts/media-complete.py              # verify signatures, hashes, sizes, references
python scripts/media-complete.py --write      # refresh dimensions, photos.js and attribution table
python scripts/media-complete.py --download   # restore missing JPEGs from the recorded sources
"""
from pathlib import Path
from io import BytesIO
from urllib.parse import unquote, urlsplit, urlunsplit
import argparse, hashlib, json, sys
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'assets/data/image-manifest.json'
EXHIBIT_MANIFEST = ROOT / 'assets/data/exhibit-manifest.json'
IMAGE_DIR = ROOT / 'assets/images'
UA = {'User-Agent': 'SuKySoHistoryLearning/1.1 (https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay)'}


def clean_url(url):
    p = urlsplit(url)
    return urlunsplit((p.scheme, p.netloc, p.path, '', ''))


def restore(key, row):
    import requests
    original = row.get('originalUrl')
    if not original:
        title = unquote(urlsplit(row['source']).path.split('/wiki/')[-1])
        response = requests.get('https://commons.wikimedia.org/w/api.php',
                                params={'action': 'query', 'format': 'json', 'titles': title,
                                        'prop': 'imageinfo', 'iiprop': 'url'}, headers=UA, timeout=40)
        response.raise_for_status()
        original = next(iter(response.json()['query']['pages'].values()))['imageinfo'][0]['url']
    response = requests.get(clean_url(original), headers=UA, timeout=60)
    response.raise_for_status()
    image = ImageOps.exif_transpose(Image.open(BytesIO(response.content))).convert('RGB')
    if image.width < 800:
        raise ValueError(f'{key}: original width {image.width} is below 800px')
    image.thumbnail((1600, 2000), Image.Resampling.LANCZOS)
    image.save(IMAGE_DIR / (key + '.jpg'), 'JPEG', quality=88, optimize=True)
    row['originalUrl'] = clean_url(original)


def write_docs(rows):
    path = ROOT / 'docs/image-attributions.md'
    previous = path.read_text('utf8')
    exhibit = previous[previous.index('## Ảnh nền và bản cắt WebP'):] if '## Ảnh nền và bản cắt WebP' in previous else ''
    lines = [
        '# Hồ sơ ảnh tư liệu', '',
        f'Kho gồm **{len(rows)} tệp JPEG cục bộ**, rộng tối thiểu 800 px. Kích thước và SHA-256 được kiểm tra từ tệp thật trong `assets/data/image-manifest.json`.', '',
        'Ảnh lấy từ Wikimedia Commons với giấy phép Public Domain, CC0, CC BY hoặc CC BY-SA được ghi trên từng hồ sơ gốc. Chú thích phân biệt ảnh cùng thời, ảnh chân dung, bản chụp văn kiện và ảnh di tích/hiện vật chụp sau sự kiện. Niên đại trên trục thời gian là niên đại sự kiện; ảnh địa điểm đương đại chỉ là tư liệu liên hệ, không được trình bày như ảnh chụp sự kiện.', '',
        'Tệp được chuẩn hóa hướng, thu nhỏ khi cần và nén JPEG; không phóng lớn nguồn ảnh nhỏ. Giao diện có thể cắt khung, phủ sắc hoặc tăng tương phản. Các bản điều chỉnh từ ảnh CC BY-SA giữ cùng giấy phép. Liên kết nguồn, tác giả, giấy phép cũng hiển thị dưới từng ảnh trong Kho tư liệu.', '',
        '## Nguồn, tác giả và giấy phép', '',
        '| Tệp cục bộ | Chú thích | Tác giả/nguồn trên Commons | Giấy phép | Kích thước |',
        '|---|---|---|---|---|',
    ]
    cell = lambda value: str(value).replace('|', r'\|').replace('\n', ' ')
    for key, row in sorted(rows.items()):
        lines.append(f"| [{key}.jpg](../assets/images/{key}.jpg) · [hồ sơ gốc]({row['source']}) | {cell(row['caption'])} | {cell(row['author'])} | [{cell(row['license'])}]({row['licenseUrl']}) | {row['width']} × {row['height']} |")
    lines += ['', '## Kiểm tra và khôi phục', '',
              'Chạy `python scripts/media-complete.py` để kiểm tra toàn bộ tệp, kích thước, SHA-256 và liên kết ảnh của bài học/sự kiện. `--download --write` khôi phục tệp bị thiếu từ URL gốc và cập nhật hồ sơ. Cần Python 3, Pillow; tải mạng cần thêm requests.', '', exhibit]
    path.write_text('\n'.join(lines).rstrip() + '\n', encoding='utf8')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--download', action='store_true')
    args = parser.parse_args()
    rows = json.loads(MANIFEST.read_text('utf8'))
    errors = []
    for key, row in rows.items():
        path = IMAGE_DIR / (key + '.jpg')
        try:
            if not path.exists() and args.download:
                restore(key, row)
            data = path.read_bytes()
            with Image.open(BytesIO(data)) as image:
                image.verify()
            with Image.open(BytesIO(data)) as image:
                size = image.size
                if image.format != 'JPEG' or size[0] < 800:
                    raise ValueError(f'invalid JPEG or width below 800: {image.format} {size}')
            digest = hashlib.sha256(data).hexdigest()
            if not args.write and row.get('sha256') and row['sha256'] != digest:
                raise ValueError('SHA-256 mismatch')
            if not args.write and (row['width'], row['height']) != size:
                raise ValueError('metadata dimensions differ from actual file')
            if not all(row.get(field) for field in ['caption','author','source','license','licenseUrl']):
                raise ValueError('missing attribution')
            if not any(part in row['license'].lower() for part in ['cc by','cc0','public domain']):
                raise ValueError('license requires manual review')
            row.update(width=size[0], height=size[1], sha256=digest)
        except Exception as error:
            errors.append(f'{key}: {error}')
    for filename in ['db.json','assets/data/db.json']:
        database = json.loads((ROOT / filename).read_text('utf8'))
        for item in database.get('events', []) + database.get('lessons', []):
            if item.get('image') not in rows:
                errors.append(f"{filename}: {item['id']} references missing photo {item.get('image')}")
    extra = {p.stem for p in IMAGE_DIR.glob('*.jpg')} - rows.keys()
    if extra:
        errors.append('JPEGs missing from manifest: ' + ', '.join(sorted(extra)))
    # Hero and title strips use their own crops; check these in addition to gallery JPEGs.
    exhibits = json.loads(EXHIBIT_MANIFEST.read_text('utf8'))
    for name, row in exhibits.items():
        try:
            path = ROOT / 'assets/exhibit' / name
            data = path.read_bytes()
            with Image.open(BytesIO(data)) as image:
                image.verify()
            with Image.open(BytesIO(data)) as image:
                if image.format != 'WEBP' or image.width < 800:
                    raise ValueError('expected a WebP photograph at least 800px wide')
                if image.size != (row['width'], row['height']):
                    raise ValueError('metadata dimensions differ from actual file')
            if hashlib.sha256(data).hexdigest() != row['sha256']:
                raise ValueError('SHA-256 mismatch')
            source = rows.get(row.get('sourceKey')) if row.get('sourceKey') else row
            if not source or not all(source.get(field) for field in ['author', 'source', 'license', 'licenseUrl']):
                raise ValueError('missing source photograph or attribution')
        except Exception as error:
            errors.append(f'exhibit/{name}: {error}')
    extra_exhibits = {p.name for p in (ROOT / 'assets/exhibit').glob('*.webp')} - exhibits.keys()
    if extra_exhibits:
        errors.append('WebP photographs missing from manifest: ' + ', '.join(sorted(extra_exhibits)))
    if errors:
        print(json.dumps({'ok': False, 'errors': errors}, ensure_ascii=False, indent=2))
        return 1
    if args.write:
        MANIFEST.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
        (ROOT / 'js/photos.js').write_text('// Ảnh tư liệu thật, nguồn mở; kích thước đo từ tệp cục bộ.\nexport const photos = ' + json.dumps(rows, ensure_ascii=False, indent=2) + ';\n', encoding='utf8')
        write_docs(rows)
    print(json.dumps({'ok': True, 'photos': len(rows), 'minimumWidth': min(p['width'] for p in rows.values()),
                      'broken': 0, 'hashes': len(rows), 'exhibitCrops': len(exhibits)}, ensure_ascii=False))
    return 0


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf8')
    raise SystemExit(main())
