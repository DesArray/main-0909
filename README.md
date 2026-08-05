# 42 Lab

Production-ready персональный технологический сайт: AI Automation, каталог 42 Projects, статьи, About/Now/Contact.

## Stack
Next.js App Router, TypeScript, Tailwind CSS, MDX-compatible content, Vercel Analytics.

## Run
```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Content
Projects live in `lib/projects.ts` behind typed models from `lib/types.ts`. Later this layer can be replaced by Supabase/PostgreSQL/CMS without rewriting UI.

### Add project №02
Edit or add an object in `lib/projects.ts` with `number: 2`, unique `slug`, `isPublic: true`, status from `projectStatuses`, and optional `updates`. No React file changes are required.

### Add article
Create `content/articles/my-slug.mdx` with frontmatter: `slug`, `title`, `description`, `category`, `tags`, `publishedAt`, `readingTime`, optional `featured`, `relatedProjects`, then write Markdown/MDX content.

## Now page
Update arrays in `app/now/page.tsx` (can later move to content file).

## Contact form
`ContactForm` currently uses a safe in-browser fallback and does not store secrets. Add a server action/API route and environment variables based on `.env.example` for production delivery.

## Vercel deploy
Import the repository in Vercel, set `NEXT_PUBLIC_SITE_URL`, run default Next.js build (`npm run build`), deploy.
