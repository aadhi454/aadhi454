# Salagundi Adikeshava Reddy — Portfolio V2

[Public portfolio](https://adikeshava-reddy.onrender.com/) · [Download résumé (PDF)](https://adikeshava-reddy.onrender.com/Adikeshava-Reddy.pdf)

An editorial portfolio featuring REVISIT, TypeDrift, MONTRO, PaperCompare AI, ClaimKavach and NEURA. The TypeDrift exercise uses a recorded OCR mismatch. The cover uses the team’s [gameplay screenshot](https://github.com/aadhi454/TypeDrift-AI-Access-Rally/blob/main/docs/waterfront-rally.webp). REVISIT uses product screenshots. The remaining project covers are illustrative artwork.

## Run locally

Use Node.js 22 or later. Run `npm ci`, `npm run build` and `npm test`. Serve `dist/` with a static HTTP server such as `python -m http.server 8080 -d dist`. The checked-in distribution includes the fonts, artwork, licence notices and résumé used by the build.

## Structure

- Edit the site in `src/index.html`, `src/style.css` and `src/projects.mjs`. The build inlines CSS and splits the animated hero from the initial module.
- Lenis handles wheel scrolling and Anime.js handles transitions. Reduced motion keeps native scrolling.
- The sculpture uses a Three.js tube with custom normals, a WebGL 2 shader and a software fallback on a worker. Run `node src/render.mjs` to render a 2100 × 2100 RGBA buffer at `/tmp/aadhi.rgba`. Convert to a transparent 1080-pixel WebP to refresh the poster.
- The résumé button serves the supplied PDF at `dist/Adikeshava-Reddy.pdf`. Replace that file directly when updating the résumé.
- For optional browser checks, temporarily copy `src/qa.html` and `node_modules/axe-core/axe.min.js` to the local web root and open `/qa.html?390,844`. Repeat with other viewport dimensions. Remove both files before release. These local timings include the test environment and are not Lighthouse scores.
