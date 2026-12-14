import json,glob,re,os,csv,concurrent.futures as cf,urllib.request
groups={'about-1':'logos','about':'about-team','adonis':'about-team','alex':'about-team','story':'story','copy-of-work':'archive-work',
 'work':'archive-work','portfolio-collections__3d-design__siller-stairs':'portfolio-siller','portfolio-collections__branding-portfilio__bavarian-bachata-congress':'portfolio-bbc',
 'portfolio-collections__branding-portfilio__peter-paul-altmann':'portfolio-altmann','portfolio-collections__branding-portfilio__tonzobeastcom':'portfolio-tonzobeast',
 'portfolio-collections__branding-portfilio__gutekunst':'portfolio-gutekunst','portfolio-collections__visual-design__my-project':'portfolio-strawhat',
 'portfolio-collections__webdesign__causeiamworthitcom':'portfolio-cause','home':'home','copy-of-home':'home','copy-of-services':'services','services':'services'}
rows=[];seen=set();jobs=[]
for f in sorted(glob.glob('pages/*.json')):
    slug=f[6:-5]
    if slug.startswith(('ai-stock','category__')): continue
    d=json.load(open(f))
    for i in d['imgs']:
        m=re.search(r'static\.wixstatic\.com/media/((e0dcdd|8bb438)_[^/]+?\.(?:png|jpe?g|webp|gif))',i['src'])
        if not m or i['bw']<40: continue
        mid=m.group(1)
        if mid in seen: continue
        seen.add(mid)
        g=groups.get(slug,'misc')
        alt=re.sub(r'[^a-z0-9]+','-',(i['alt'] or '').lower()).strip('-')[:50] or 'img'
        name=f"{alt}__{mid.split('_')[1][:10]}{os.path.splitext(mid)[1]}"
        path=f'images/{g}/{name}'
        jobs.append((f'https://static.wixstatic.com/media/{mid}',path))
        rows.append([g,path,slug,i['alt'],i['w'],i['h'],f'https://static.wixstatic.com/media/{mid}'])
def get(j):
    url,p=j
    os.makedirs(os.path.dirname(p),exist_ok=True)
    if os.path.exists(p) and os.path.getsize(p)>0: return 0
    try:
        req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
        data=urllib.request.urlopen(req,timeout=60).read(); open(p,'wb').write(data); return 0
    except Exception as e: print('FAIL',url,e); return 1
with cf.ThreadPoolExecutor(12) as ex: fails=sum(ex.map(get,jobs))
with open('images/manifest.csv','w',newline='') as fh:
    w=csv.writer(fh); w.writerow(['group','path','source_page','alt','display_w','display_h','original_url']); w.writerows(rows)
print(len(jobs),'fails',fails)
