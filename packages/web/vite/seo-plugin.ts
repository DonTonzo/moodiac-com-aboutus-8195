import type { Plugin } from 'vite';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { injectSeo, getSeo, legacyRedirect } from '../src/web/lib/seo';
import { injectSocialHead } from '../src/web/lib/social-document';
import { socialPath, socialRedirect } from '../src/web/lib/social-route';

export default function seoPlugin(): Plugin {
  let root = '';
  let build = false;
  return {
    name:'moodiac-localized-seo',
    configResolved(config) {
      root = config.root;
      build = config.command === 'build';
    },
    closeBundle() {
      if (!build) return;
      // Keep rendering inside Vite's lifecycle: a direct `vite build` must
      // produce the same document output as the package build command.
      execFileSync('bun', ['scripts/prerender.tsx'], { cwd: root, stdio: 'inherit' });
    },
    transformIndexHtml: { order:'pre',handler(html,ctx){
      const url = new URL(ctx.originalUrl ?? ctx.path, 'http://localhost');
      return url.pathname === socialPath ? injectSocialHead(html) : injectSeo(html,ctx.originalUrl??ctx.path);
    } },
    configureServer(server) {
      server.middlewares.use((req,res,next)=>{
        const url=new URL(req.url??'/', 'http://localhost');
        const path=url.pathname;
        const target=socialRedirect(path,url.search) ?? legacyRedirect(path,url.search);
        if(target){res.writeHead(301,{Location:target});res.end();return;}
        if(path==='/sitemap.xml'||path==='/robots.txt') {
          const file=resolve(server.config.root,'dist',path.slice(1));
          if(existsSync(file)){res.setHeader('Content-Type',path.endsWith('.xml')?'application/xml':'text/plain');res.end(readFileSync(file));return;}
        }
        if(path!==socialPath&&req.headers.accept?.includes('text/html')&&!path.startsWith('/api')&&!path.startsWith('/@')&&!getSeo(path).known)res.statusCode=404;
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req,res,next)=>{
        const url = new URL(req.url ?? '/', 'http://localhost');
        const target = socialRedirect(url.pathname,url.search);
        if (target) { res.writeHead(301,{Location:target});res.end();return; }
        next();
      });
    }
  };
}