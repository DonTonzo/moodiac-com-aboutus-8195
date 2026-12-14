import { useEffect } from "react";
import { socialPath } from "./social-route";

const icon = `${socialPath}images/social-mark.svg`;
const description = "Plan, review, and hand off social content with Moodiac Social.";
const title = "Moodiac Social · Publishing studio";
const url = `https://moodiac.com${socialPath}`;
const socialHead = `
    <title>${title}</title>
    <meta name="description" content="${description}">
    <meta name="robots" content="noindex, follow">
    <meta name="theme-color" content="#15121c">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${url}">
    <link rel="canonical" href="${url}">
    <link rel="icon" type="image/svg+xml" href="${icon}">
    <link rel="apple-touch-icon" href="${socialPath}images/pwa/icon-192.png">
    <link rel="manifest" href="${socialPath}manifest.webmanifest">
`;

export function injectSocialHead(html: string) {
  return html
    .replace(/<html[^>]*>/, '<html lang="en">')
    .replace(/<head>([\s\S]*?)<\/head>/, (_, head: string) => {
      const shared = head
        .replace(/<title>[\s\S]*?<\/title>/g, "")
        .replace(
          /<meta\s+[^>]*(?:name="(?:description|robots|theme-color|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/g,
          "",
        )
        .replace(
          /<link\s+[^>]*rel="(?:icon|apple-touch-icon|canonical|alternate|manifest)"[^>]*>/g,
          "",
        )
        .replace(
          /<script[^>]*(?:src="\/theme-init\.js"|id="moodiac-schema")[^>]*>[\s\S]*?<\/script>/g,
          "",
        );
      return `<head>${shared}${socialHead}</head>`;
    });
}

// Managed production hosts may serve the shared index as an SPA fallback.
// Give that document the same route-specific head without changing the main site.
export function useSocialDocument() {
  useEffect(() => {
    if (
      document.head.querySelector(`link[rel="manifest"][href="${socialPath}manifest.webmanifest"]`)
    )
      return;
    const lang = document.documentElement.lang;
    const previous = Array.from(
      document.head.querySelectorAll(
        'title, meta[name="description"], meta[name="robots"], meta[name="theme-color"], meta[property^="og:"], meta[name^="twitter:"], link[rel="icon"], link[rel="apple-touch-icon"], link[rel="canonical"], link[rel="alternate"], link[rel="manifest"], #moodiac-schema',
      ),
    );
    const template = document.createElement("template");
    template.innerHTML = socialHead;
    const nodes = Array.from(template.content.childNodes);
    previous.forEach((node) => node.remove());
    document.head.append(...nodes);
    document.documentElement.lang = "en";
    return () => {
      nodes.forEach((node) => node.parentNode?.removeChild(node));
      document.head.append(...previous);
      document.documentElement.lang = lang;
    };
  }, []);
}
