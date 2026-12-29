# Vikas Verma — Developer Portfolio

A dark, responsive portfolio built with Next.js App Router, React and custom CSS. It is configured for static export and can be deployed to Vercel, Netlify or any static host.

## Before publishing — personalize these details

1. In `app/page.tsx`, replace `YOUR_EMAIL@example.com` with your professional email address.
2. Replace `https://github.com/your-github-username` with your actual GitHub profile URL.
3. Add your current employer, exact job title, and employment dates in the `experience` array. The current wording intentionally avoids inventing employer or date details.
4. Review the Antre, GVMS and Asin descriptions. Add accurate project details, screenshots and public links where available. The current descriptions are intentionally general because detailed project briefs and URLs were not available.
5. Add your resume PDF as `public/Vikas-Verma-Resume.pdf`, then add a resume link/button to the page if desired.
6. Confirm that Sysnova CRM is publicly viewable and that you are permitted to showcase it. The CRM URL is included as a project link.
7. Verify all technologies and learning-status labels before publishing.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for deployment

```bash
npm run build
```

Because `next.config.ts` enables static export, the production website is generated in `out/`.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel using GitHub.
3. Import the repository.
4. Keep the framework preset as Next.js and deploy.
5. Vercel will provide a public URL such as `https://your-project.vercel.app`.

No environment variables are required for this static portfolio.
