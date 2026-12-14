import app from './api';
import { Hono } from 'hono';
import { resolve, extname } from 'node:path';
import { coreSeo, getSeo, injectSeo, legacyRedirect, localizedPath, parseSitePath } from './web/lib/seo';
import { injectSocialHead } from './web/lib/social-document';
import { socialPath, socialRedirect } from './web/lib/social-route';

// Frontend document/static serving; API procedures retain the existing Hono mount.
const dist=resolve(import.meta.dirname,'../dist');
const frontend=new Hono();
frontend.all('/api/*',c=>app.fetch(c.req.raw));
frontend.get('*',async c=>{
  const path=c.req.path;
  if(path.includes('..')||path.includes('\\'))return c.text('Invalid path',400);
  const search=new URL(c.req.url).search;
  const target=socialRedirect(path,search) ?? legacyRedirect(path,search);
  if(target)return c.redirect(target,301);
  if(path===socialPath) {
    const headers={'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex, follow'};
    const document=Bun.file(resolve(dist,'social','index.html'));
    if(await document.exists())return new Response(document,{headers});
    const entry=Bun.file(resolve(dist,'index.html'));
    if(await entry.exists())return c.html(injectSocialHead(await entry.text()),200,headers);
    return c.text('The workspace is temporarily unavailable. Please try again shortly.',503);
  }
  const {localized,route}=parseSitePath(path);
  if(!localized && (coreSeo[route]||getSeo(path).known))return c.redirect(localizedPath('en',route)+new URL(c.req.url).search,301);
  if(localized && path.endsWith('/'))return c.redirect(path.replace(/\/$/,'')+new URL(c.req.url).search,301);
  const staticFile=Bun.file(resolve(dist,path.replace(/^\//,'')));
  if(extname(path) && !path.startsWith('/prerender/') && await staticFile.exists()) {
    return new Response(staticFile,{headers:{'Content-Type':staticFile.type,...(path.startsWith('/assets/')?{'Cache-Control':'public, max-age=31536000, immutable'}:{})}});
  }
  if(getSeo(path).known && localized) {
    const document=Bun.file(resolve(dist,'prerender',path.slice(1),'index.html'));
    if(await document.exists())return new Response(document,{headers:{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex, follow'}});
    // A partial deployment must not take the website offline. Keep the
    // regular React entry available with route-specific metadata; build-time
    // rendering remains the normal path and is checked by the build hook.
    const entry=Bun.file(resolve(dist,'index.html'));
    if(await entry.exists()) {
      console.error(`Missing pre-rendered document for ${path}; serving React fallback.`);
      return c.html(injectSeo(await entry.text(),path),200,{'X-Robots-Tag':'noindex, follow','Cache-Control':'no-store'});
    }
    return c.text('The website is temporarily unavailable. Please try again shortly.',503);
  }
  if(extname(path)&&extname(path)!=='.html')return c.text('Not found',404);
  const notFound=Bun.file(resolve(dist,'404.html'));
  return new Response(await notFound.exists()?notFound:'Page not found',{status:404,headers:{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex, follow'}});
});
const server=Bun.serve({port:Number(process.env.PORT??3000),fetch:frontend.fetch});
console.log(`Moodiac pre-rendered server ready on ${server.port}`);
