from pathlib import Path
from urllib.parse import unquote,urlsplit
import requests,re,html,json,concurrent.futures,time
state=(Path(__file__).resolve().parents[1] / 'work' / 'media-research')
UA={'User-Agent':'SuKySoHistoryLearning/1.1 (https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay)'}
pages={'rosetta':'Rosetta_Stone','giza':'Giza_pyramid_complex','heritage':'World_Heritage_Centre','terracotta':'Terracotta_Army','ashoka':'Lion_Capital_of_Ashoka','parthenon':'Parthenon','printing':'Gutenberg_press','steam':'Watt_steam_engine','eniac':'ENIAC','borobudur':'Borobudur','dong-son':'Ngoc_Lu_drum','my-son':'Mỹ_Sơn','oc-eo':'Óc_Eo','ethnology':'Vietnam_Museum_of_Ethnology','american':'United_States_Declaration_of_Independence','industrial-capital':'Ford_Model_T','soviet':'Winter_Palace','indonesia':'Proclamation_of_Indonesian_Independence','bach-dang':'Battle_of_Bạch_Đằng_(1288)','chi-lang':'Chi_Lăng_District','citadel-ho':'Citadel_of_the_Hồ_Dynasty','minh-mang':'Tomb_of_Minh_Mang','hcm-portrait':'Ho_Chi_Minh','phan-chau-trinh':'Phan_Châu_Trinh','pac-bo':'Pác_Bó','tan-trao':'Tân_Trào','dong-khoi':'Bến_Tre','vietbac-site':'ATK_(Vietnam)','wto':'World_Trade_Organization','rice':'Rice_production_in_Vietnam','reunification':'National_Assembly_Building_(Vietnam)','lang-son':'Battle_of_Lạng_Sơn_(1979)','malta':'Malta_Summit','nixon-china':'Strategic_Arms_Limitation_Talks','truman':'Truman_Doctrine','nguyen-ai-quoc':'Ho_Chi_Minh','unesco':'Headquarters_of_UNESCO','an-lao':'An_Lão_district,_Bình_Định','phuoc-long':'Phước_Long','china-reform':'Deng_Xiaoping','malacca':'A_Famosa','south-china-sea':'Paracel_Islands'}
def get(x):
 key,title=x;cache=state/('wiki-media-'+key+'.json')
 if cache.exists() and json.loads(cache.read_text('utf8')):return key,json.loads(cache.read_text('utf8'))
 try:
  saved=state/('wiki-'+key+'.html')
  if saved.exists():text=saved.read_text(encoding='utf8')
  else:
   r=requests.get('https://en.wikipedia.org/wiki/'+title,headers=UA,timeout=40);r.raise_for_status();text=r.text;saved.write_text(text,encoding='utf8')
  images=re.findall(r'<img[^>]+src="([^"]+)"',text)
  og=re.search(r'<meta property="og:image" content="([^"]+)"',text)
  if og:images.insert(0,og[1])
  titles=[]
  for u in images:
   u=html.unescape(u)
   if not any(host in u for host in ['upload.wikimedia.org/wikipedia/','thumb.wikimedia.org/wikipedia/']) or '.svg' in u or '.gif' in u:continue
   parts=urlsplit('https:'+u if u.startswith('//')else u).path.split('/')
   name=unquote(parts[-2] if '/thumb/'in u else parts[-1])
   if name.lower().endswith(('.jpg','.jpeg','.png','.tif','.tiff')) and name not in titles:titles.append(name)
  cache.write_text(json.dumps(titles[:8],ensure_ascii=False,indent=2),encoding='utf8');return key,titles[:8]
 except Exception as e:return key,{'error':str(e)}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as p:results=dict(p.map(get,pages.items()))
(state/'wiki-media.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
for k,v in results.items():print(k,v[:4] if isinstance(v,list)else v)
