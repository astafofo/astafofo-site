# ASTAFOFO

Use Node.js 24 and npm. Run from the folder containing package.json.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Stop development with Ctrl+C before testing the production build.

```sh
npm run build
npm start
```

## Publication

Import this directory from a Git repository into Vercel as a Next.js project. Keep the default output directory and use npm run build. The production domain is picked up automatically from VERCEL_PROJECT_PRODUCTION_URL. Set NEXT_PUBLIC_SITE_URL only to override it with a full HTTPS origin. Redeploy after changing the URL.

## Editing

- src/config/site.ts holds the biography, interests, philosophy and links. Email takes a bare address. Enter full HTTPS URLs for GitHub, Dev.to.
- src/config/articles.ts accepts an optional url and minutes on each entry. Only verified links should be added. The Dev.to profile controls the article archive button.
- src/config/projects.ts accepts name, description, stack (list), image (local path starting with / relative to public), alt, github and optional demo. Use 1200 × 630 artwork.
- src/app/layout.tsx holds share and search copy. The copyright year is generated at build time.

The chrome illustration is included as an optimized WebP. Fonts are bundled locally. No backend or API credentials are required.
