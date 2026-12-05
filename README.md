# Mohammed Owais | Portfolio

Static portfolio site (HTML, CSS, JavaScript). No build step.

## Run
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Add a project
Edit `js/data/projects.js`. It appears on the Home and Projects pages automatically.

## Add your own files
- `assets/images/profile.jpg` : profile photo (shown on About)
- `assets/images/projects/` : project screenshots (set the `image` field)
- `assets/resume/Mohammed-Owais-Resume.pdf` : resume for the download button
- `assets/icons/favicon.ico` : browser tab icon

## Deploy (free)
Netlify Drop, Vercel, or GitHub Pages. Upload this whole folder.

## Vercel
`vercel.json` gives clean URLs (`/contact` instead of `/contact.html`), security headers, and short links:
`/resume` (opens your PDF), `/github`, `/leetcode`, `/work`, `/hire`.
Vercel shows `404.html` automatically for pages that don't exist.
Clean URLs only work on Vercel. Locally, open the `.html` files directly or use `npx vercel dev`.
If you get a custom domain, replace `mohammedowais.vercel.app` in `sitemap.xml`, `robots.txt`, and the `canonical`/`og:` tags in each page.
