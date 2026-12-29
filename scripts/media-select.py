from pathlib import Path
import json,requests,concurrent.futures,html,re,time
s=(Path(__file__).resolve().parents[1] / 'work' / 'media-research');UA={'User-Agent':'SuKySoHistoryLearning/1.1 (https://github.com/haducmanh25122007-cloud/cse122-timeline-teamSuKiNgayNay)'}
w=json.loads((s/'wiki-media.json').read_text('utf8'))
choices={k:v[0] for k,v in w.items()if isinstance(v,list)and v}
choices.update({'printing':'Metal_movable_type.jpg','borobudur':'Borobudur-Nothwest-view.jpg','oc-eo':'Visnu_Oc_Eo.jpg','industrial-capital':'1925_Ford_Model_T_touring.jpg','malta':'Malta_Summit_-_Bush_Gorbachev_Meeting_Monument.jpeg','truman':'Truman_Doctrine,_03-12-1947,_Page_1_(5476286491).jpg','nguyen-ai-quoc':'Nguyễn_Tất_Thành_(阮必誠)_security_report_by_the_Government-General_of_French_Indo-China_(năm_1920).jpg'})
# Bức chạm chiến thắng là tác phẩm hội họa, không dùng thay ảnh sự kiện.
choices.pop('bach-dang',None);choices.pop('my-son',None);choices.pop('an-lao',None)
extra={'my-son':'Category:Mỹ_Sơn','bach-dang':'Category:Bạch_Đằng_stakes','minh-mang':'Category:Tomb_of_Minh_Mang','tan-trao':'Category:Tân_Trào_communal_house','dong-khoi':'Category:Đồng_Khởi_monument','reunification':'Category:National_Assembly_House_of_Vietnam','vietbac-site':'Category:Định_Hóa','phuoc-long':'Category:Phước_Long','an-lao':'Category:An_Lão_district,_Bình_Định'}
def api(params):
 for t in range(3):
  try:
   r=requests.get('https://commons.wikimedia.org/w/api.php',params={'action':'query','format':'json',**params},headers=UA,timeout=40);r.raise_for_status();d=r.json()
   if 'error'in d:raise ValueError(d['error'])
   return d
  except Exception:
   if t==2:raise
   time.sleep(1+t)
def getcat(x):
 k,title=x
 try:return k,api({'list':'categorymembers','cmtitle':title,'cmtype':'file','cmlimit':8})
 except Exception as e:return k,str(e)
with concurrent.futures.ThreadPoolExecutor(max_workers=3)as p:cats=dict(p.map(getcat,extra.items()))
(s/'categories.json').write_text(json.dumps(cats,ensure_ascii=False,indent=2),encoding='utf8')
for k,d in cats.items():print('CATEGORY',k,[i['title']for i in d.get('query',{}).get('categorymembers',[])]if isinstance(d,dict)else d)
def info(x):
 k,title=x;cache=s/('info-'+k+'.json')
 if cache.exists():return k,json.loads(cache.read_text('utf8'))
 try:
  d=api({'titles':'File:'+title.replace('_',' '),'prop':'imageinfo','iiprop':'url|size|extmetadata','iiurlwidth':1280});p=next(iter(d['query']['pages'].values()));i=p['imageinfo'][0];m=i.get('extmetadata',{});strip=lambda v:html.unescape(re.sub('<[^>]+>','',v or '')).strip();val=lambda k:strip(m.get(k,{}).get('value',''))
  data={'title':p['title'],'source':i['descriptionurl'],'url':i.get('thumburl',i['url']),'original':i['url'],'width':i.get('thumbwidth',i['width']),'height':i.get('thumbheight',i['height']),'originalWidth':i['width'],'license':val('LicenseShortName'),'licenseUrl':val('LicenseUrl'),'author':val('Artist'),'description':val('ImageDescription'),'date':val('DateTimeOriginal')};cache.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8');return k,data
 except Exception as e:return k,{'error':str(e)}
with concurrent.futures.ThreadPoolExecutor(max_workers=3)as p:result=dict(p.map(info,choices.items()))
(s/'selected-media.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
for k,x in result.items():print(k,x.get('originalWidth'),x.get('license'),x.get('title',x.get('error')))
