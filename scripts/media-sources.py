from pathlib import Path
import requests,json,time,re,html,concurrent.futures
out=Path(__file__).resolve().parents[1]/'assets/data';out.mkdir(exist_ok=True)
state=(Path(__file__).resolve().parents[1] / 'work' / 'media-research');state.mkdir(exist_ok=True)
UA={'User-Agent':'SuKySoHistoryLearning/1.1 (https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay)'}
queries={
'rosetta':'Rosetta Stone British Museum photograph','giza':'Giza pyramids photograph','heritage':'UNESCO headquarters Paris','hue':'Hue Imperial City Ngo Mon','terracotta':'Terracotta Army Pit 1','ashoka':'Ashoka pillar Sarnath capital','parthenon':'Parthenon Athens','printing':'Gutenberg printing press','steam':'Watt steam engine','eniac':'ENIAC US Army','borobudur':'Borobudur temple aerial','angkor':'Angkor Wat temple','dong-son':'Ngoc Lu bronze drum','my-son':'My Son sanctuary temple','oc-eo':'Oc Eo artifacts museum','ethnology':'Vietnam Museum Ethnology house','bastille':'Declaration Rights Man Citizen 1789 document','american':'Declaration independence United States original document','industrial-capital':'Ford assembly line 1913','soviet':'Winter Palace Saint Petersburg photograph','soviet-flag':'Soviet Union flag Kremlin 1991 photograph','indonesia':'Proclamation Indonesian independence 1945 photograph','bach-dang':'Bach Dang stakes museum','chi-lang':'Chi Lang pass Vietnam','citadel-ho':'Citadel Ho Dynasty Vietnam','le-thanh-tong':'Le Thanh Tong temple Thanh Hoa','minh-mang':'Minh Mang tomb Hue','south-china-sea':'Vietnam Hoang Sa exhibition map','hcm-portrait':'Ho Chi Minh 1946 portrait photograph','phan-chau-trinh':'Phan Chau Trinh photograph','pac-bo':'Pac Bo cave Cao Bang','tan-trao':'Tan Trao communal house','dong-khoi':'Dong Khoi monument Ben Tre','vietbac-site':'ATK Dinh Hoa memorial house','wto':'World Trade Organization headquarters Geneva','rice':'Rice harvest Vietnam Mekong','reunification':'Vietnam National Assembly Ba Dinh hall','lang-son':'Lang Son war memorial 1979','truong-sa-site':'Truong Sa island Vietnam','malta':'Malta summit Bush Gorbachev 1989','nixon-china':'Nixon Brezhnev Moscow 1972 signing','truman':'Harry Truman March 1947 Congress','nguyen-ai-quoc':'Ho Chi Minh Paris 1921 photograph','unesco':'UNESCO headquarters Paris','an-lao':'An Lao Binh Dinh monument','phuoc-long':'Phuoc Long victory monument'
}
def plain(s):return html.unescape(re.sub('<[^>]+>','',s or '')).strip()
def call(params):
 for i in range(4):
  try:
   r=requests.get('https://commons.wikimedia.org/w/api.php',params={'format':'json','action':'query',**params},headers=UA,timeout=45);r.raise_for_status();return r.json()
  except Exception:
   if i==3:raise
   time.sleep(2+i)
def find(item):
 key,q=item;cache=state/('media-'+key+'.json')
 if cache.exists():return key,json.loads(cache.read_text('utf8'))
 try:
  d=call({'generator':'search','gsrsearch':q,'gsrnamespace':6,'gsrlimit':5,'prop':'imageinfo','iiprop':'url|size|extmetadata','iiurlwidth':1280})
  found=[]
  for p in d.get('query',{}).get('pages',{}).values():
   i=p.get('imageinfo',[{}])[0];m=i.get('extmetadata',{});v=lambda k:plain(m.get(k,{}).get('value',''))
   if max(i.get('width',0),i.get('height',0))<800 or not i.get('url','').lower().split('?')[0].endswith(('.jpg','.jpeg','.png','.tif','.tiff')):continue
   lic=v('LicenseShortName')
   if not any(t in lic.lower() for t in ['cc by','public domain','cc0','pd']):continue
   found.append(dict(title=p['title'],source=i.get('descriptionurl'),url=i.get('thumburl',i.get('url')),original=i.get('url'),width=i.get('thumbwidth',i.get('width')),height=i.get('thumbheight',i.get('height')),originalWidth=i.get('width'),license=lic,licenseUrl=v('LicenseUrl'),author=v('Artist'),description=v('ImageDescription'),date=v('DateTimeOriginal'),index=p.get('index',999)))
  found.sort(key=lambda x:x['index']);cache.write_text(json.dumps(found,ensure_ascii=False,indent=2),encoding='utf8');return key,found
 except Exception as e:return key,[{'error':str(e)}]
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(max_workers=3) as p:
  result=dict(p.map(find,queries.items()))
 (state/'media-candidates.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
 for k,v in result.items():print(k,[(a.get('title'),a.get('license')) for a in v[:3]])
