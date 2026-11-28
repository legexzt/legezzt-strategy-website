# AGY brief — GitHub Actions pipeline + AWS deploy

## Order of work
1. Finish the current task first: fix the `tsc --noEmit` path-alias failure, then build the app shell, entrance (framed Z + sleeve + name), subject covers, dashboards, and question views per `docs/AGY_BRIEF_Visual_Motion_System.md` and `docs/AGY_UPDATE_2026-11-29_scope_all_subjects_modes.md`.
2. Only after `npm run build` passes cleanly, set up the pipeline and deploy (below).
3. Push to GitHub after each milestone, as before.

## Pipeline — `.github/workflows/deploy.yml`
- Trigger: push to `main`.
- Steps: checkout → setup-node 24 → `npm ci` → `npm run build` → deploy `dist/` to S3 → CloudFront invalidation.
- AWS region: `us-east-1`. Bucket: create `legezt-strategy-website` (S3, public-read via CloudFront OAC only — no public S3 website endpoint, no open bucket policy). CloudFront distribution with the S3 origin; default root object `index.html`; SPA fallback (custom error response 403/404 → `/index.html`, 200).
- Auth: use the repo secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION` — they are already set in the repo. Never print them, never echo them, never commit them, never put them in any file.
- Use `aws-actions/configure-aws-credentials@v4` and `aws s3 sync dist/ s3://legezt-strategy-website --delete`, then `aws cloudfront create-invalidation`.

## Manual verification deploy
Deploy once manually from Kali after the pipeline file is pushed, confirm the CloudFront URL returns 200 with the real site content (`curl -s -o /dev/null -w "%{http_code}"`), then confirm the pipeline's first auto-deploy on the next push works the same way. Report the live CloudFront URL.

## Do not
- Do not download or execute `modern-web-guidance` (or any other package the brief does not name).
- Do not put any credential, key, or secret in the repo, in a workflow file, or in a log.
- Do not change the design brief, the data JSONs, or the verified BEFA answers.
- Do not advance past the review gates in section 10 of the visual brief (1440px / 390px / 360px screenshots, motion recordings, theme change, reduced-motion entrance) without the owner's review.
