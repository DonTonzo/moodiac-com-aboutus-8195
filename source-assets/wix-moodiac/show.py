import json,sys,re
common=None
for slug in sys.argv[1:]:
    d=json.load(open(f'pages/{slug}.json'))
    t=d['text']
    # strip wix banner/nav and footer
    t=re.sub(r'^Skip to Main Content.*?Log In\n','',t,flags=re.S)
    t=t.split('JOIN OUR FAMILY')[0]
    t=re.sub(r'[​]+','',t); t=re.sub(r'\n\s*\n+','\n',t)
    print('=====',slug,'|',d['meta']['title'],'|',d['meta']['desc'][:200])
    print(t[:int(sys.argv[0:1] and 5000)])
    imgs=[i for i in d['imgs'] if i['bw']>120]
    print('IMGS',len(imgs),[ (i['alt'][:40],i['w'],i['h']) for i in imgs][:30])
    print('VIDS',[v['src'][:120] for v in d['vids'] if 'wixapps' not in v['src'] and 'doubleclick' not in v['src'] and 'recaptcha' not in v['src']])
