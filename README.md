# Usama Jawed Portfolio

Astro portfolio for recruiter and freelance lead generation, prepared for Sanity CMS.

## Stack

- Astro
- TypeScript
- Tailwind CSS
- React
- Sanity CMS

## Local Setup

Install dependencies:

```bash
npm install
```

Start the Astro site:

```bash
npm run dev
```

Start Sanity Studio:

```bash
npm run studio
```

## Sanity Setup

1. Create a free Sanity project.
2. Copy `.env.example` to `.env`.
3. Replace `your-project-id` with your Sanity project ID.
4. Keep the dataset as `production` unless you create a different dataset.
5. Run `npm run studio` to manage content locally.

The site currently uses local starter content from `src/content/site.ts`, so it can build before Sanity is connected.

## Deployment

Recommended low-cost deployment:

- Hosting: Cloudflare Pages
- CMS: Sanity Free
- Domain: Namecheap, Cloudflare Registrar, or GoDaddy without paid domain protection
