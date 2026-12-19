import { createElement, type ComponentType, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { Shell } from '../legacy/shell';
import type { Language } from '../legacy/contexts/LanguageContext';

export type Lang = Language;

const NO_PREFIX = /^\/(it(\/|$)|_img\/|_astro\/|momente-data\/|studio(\/|$)|api\/|favicon|manifest)/;

/** Interne Links auf italienischen Seiten bekommen das Präfix /it */
export function localizeLinks(html: string, lang: Lang): string {
  if (lang === 'de') return html;
  return html.replace(/href="(\/[^"]*)"(\s+data-lang-link="de")?/g, (m, href: string, deMarker?: string) => {
    if (deMarker || NO_PREFIX.test(href)) return m;
    return `href="/it${href === '/' ? '/' : href}"`;
  });
}

function stripTags(s: string): string {
  return s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Titel und Beschreibung aus dem gerenderten Inhalt ableiten (erstes h1 und erster Absatz danach) */
export function extractMeta(html: string): { h1?: string; description?: string } {
  const main = html.slice(html.indexOf('</header>') + 1);
  const h1m = main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const h1 = h1m ? stripTags(h1m[1]) : undefined;
  const after = h1m ? main.slice((h1m.index ?? 0) + h1m[0].length) : main;
  const pm = after.match(/<p[^>]*>([\s\S]*?)<\/p>/);
  let description = pm ? stripTags(pm[1]) : undefined;
  if (description && description.length > 160) description = description.slice(0, 157).replace(/\s+\S*$/, '') + ' …';
  return { h1, description };
}

/** Rendert eine Seite (React, nur beim Build) samt Header und Footer zu HTML */
export function renderPage(Page: ComponentType | (() => ReactNode), lang: Lang, pathname: string): string {
  const html = renderToString(createElement(Shell, { language: lang, pathname }, createElement(Page as ComponentType)));
  return localizeLinks(html, lang);
}
