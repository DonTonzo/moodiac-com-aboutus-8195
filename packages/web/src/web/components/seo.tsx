import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from './language';
import { getSeo, localizedPath } from '../lib/seo';

export function Seo() {
  const [route] = useLocation();
  const { language } = useLanguage();
  useEffect(() => {
    const seo=getSeo(localizedPath(language,route));
    document.title=seo.title;
    const meta=(attribute:'name'|'property',name:string,content:string)=>{
      let element=document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
      if(!element) {element=document.createElement('meta');element.setAttribute(attribute,name);document.head.append(element);}
      element.content=content;
    };
    meta('name','description',seo.description);meta('name','robots','noindex, follow');
    meta('property','og:title',seo.title);meta('property','og:description',seo.description);meta('property','og:url',seo.url);
    meta('property','og:locale',({en:'en_US',de:'de_DE',el:'el_GR'})[language]);
    meta('name','twitter:title',seo.title);meta('name','twitter:description',seo.description);
    document.querySelectorAll('link[rel="canonical"],link[rel="alternate"][hreflang]').forEach(link=>link.remove());
    const canonical=document.createElement('link');canonical.rel='canonical';canonical.href=seo.url;document.head.append(canonical);
    if(seo.known) [...seo.alternates,{language:'x-default',url:seo.alternates[0]!.url}].forEach(alt=>{const link=document.createElement('link');link.rel='alternate';link.hreflang=alt.language;link.href=alt.url;document.head.append(link);});
    let schema=document.getElementById('moodiac-schema');if(!schema){schema=document.createElement('script');schema.setAttribute('type','application/ld+json');schema.id='moodiac-schema';document.head.append(schema);}schema.textContent=JSON.stringify(seo.graph);
  },[route,language]);
  return null;
}