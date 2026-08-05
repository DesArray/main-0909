import fs from 'node:fs';import path from 'node:path';import matter from 'gray-matter';import type { Article, ArticleMeta } from './types';
const dir=path.join(process.cwd(),'content/articles');
export function getArticles():Article[]{return fs.readdirSync(dir).filter(f=>f.endsWith('.mdx')||f.endsWith('.md')).map(f=>{const raw=fs.readFileSync(path.join(dir,f),'utf8');const {data,content}=matter(raw);return {...data,slug:data.slug??f.replace(/\.mdx?$/,''),content} as Article}).sort((a,b)=>+new Date(b.publishedAt)-+new Date(a.publishedAt))}
export function getArticle(slug:string){return getArticles().find(a=>a.slug===slug)}
export function getFeaturedArticles(){const all=getArticles(); const f=all.filter(a=>a.featured); return (f.length?f:all).slice(0,4)}
export function getArticleMetas():ArticleMeta[]{return getArticles().map(({content,...m})=>m)}
