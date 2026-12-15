# Astafofo · Portfolio V3

Next.js App Router with TypeScript, Motion and self-hosted fonts. Use Node 24 and npm ci, then npm run dev. Run npm run build and npm start to check production.

## Publishing

Keep the existing GitHub repository connected to Vercel. Push the changed files to main. No new project or required variables. NEXT_PUBLIC_SITE_URL overrides the production origin if it changes. Keep the Google Search Console verification in src/app/layout.tsx.

## Curation

- Projects in src/config/projects.ts are always displayed. For additional original public projects add a description and the GitHub topic astafofo-portfolio. The site scans the 100 most recently updated public repositories, excluding forks and archived repositories from automatic selection. Remove the topic to unlist a new project. The four original project notes follow the configured project order in src/app/projects/[slug]/page.tsx.
- The latest six DEV articles are fetched from the public API. src/config/articles.ts supplies backup entries and related reading. Keep its original order for project references.
- Vercel can regenerate pages on visits after one hour. When APIs are unavailable or rate limited, the four configured projects and six configured articles remain available. GitHub counts are hidden without data. LeetCode uses an external stats card with a profile link.
- Update public accounts and email in src/config/site.ts. The contact form opens a draft in the visitor’s mail app by default. No messages are stored. For optional direct submissions configure NEXT_PUBLIC_FORMSPREE_ID with your own Formspree form ID in Vercel and redeploy. This sends visitor form fields to Formspree.
