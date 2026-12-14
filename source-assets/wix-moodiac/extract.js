(async()=>{
 for(let i=0;i<40;i++){window.scrollBy(0,700);await new Promise(r=>setTimeout(r,180));if(innerHeight+scrollY>=document.body.scrollHeight-5&&i>4)break;}
 await new Promise(r=>setTimeout(r,800));
 const abs=u=>{try{return new URL(u,location.href).href}catch{return u}};
 const imgs=[...document.querySelectorAll('img')].map(i=>({src:i.currentSrc||i.src,alt:i.alt||'',w:i.naturalWidth,h:i.naturalHeight,bw:Math.round(i.getBoundingClientRect().width)}));
 const bg=[...document.querySelectorAll('[style*="background-image"]')].map(e=>e.style.backgroundImage);
 const vids=[...document.querySelectorAll('video,iframe,wix-video')].map(v=>({tag:v.tagName,src:v.currentSrc||v.src||v.getAttribute('data-src')||'',poster:v.poster||''}));
 const links=[...document.querySelectorAll('a[href]')].map(a=>({t:a.innerText.trim().slice(0,120),h:abs(a.getAttribute('href'))}));
 const heads=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h=>h.tagName+': '+h.innerText.trim()).filter(x=>x.length>4);
 const meta={title:document.title,desc:(document.querySelector('meta[name=description]')||{}).content||'',og:(document.querySelector('meta[property="og:image"]')||{}).content||''};
 const forms=[...document.querySelectorAll('form,input,textarea,select')].map(f=>f.tagName+':'+(f.name||f.placeholder||f.getAttribute('aria-label')||'')).slice(0,80);
 return JSON.stringify({url:location.href,meta,heads,text:document.body.innerText,imgs,bg,vids,links,forms});
})()
