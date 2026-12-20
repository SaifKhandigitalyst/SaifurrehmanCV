# saifurrehman.cv — CV Writing & Online Apply Service

Static-exported Next.js (App Router) website + Cloudflare Pages Functions API + Cloudflare D1 leads database + password-protected `/admin` dashboard.

## 1. Local Development

```bash
npm install
npm run dev
```

Build static export (`out/`):

```bash
npm run build
```

## 2. One-Time Cloudflare D1 & Secrets Setup

1. **Create the D1 database** in Cloudflare (or via Wrangler CLI):
   ```bash
   npx wrangler d1 create saifurrehman-cv-leads
   ```
   Copy the returned `database_id` into `wrangler.toml` (`REPLACE_WITH_YOUR_D1_DATABASE_ID`).

2. **Apply the database schema migration**:
   ```bash
   npx wrangler d1 migrations apply saifurrehman-cv-leads --remote
   ```

3. **Create the Cloudflare Pages project** (`saifurrehman-cv`) and bind D1:
   - In Cloudflare Dashboard → Workers & Pages → `saifurrehman-cv` → Settings → Bindings:
     - Add D1 database binding: Variable name = `DB`, Database = `saifurrehman-cv-leads`.
   - In Settings → Environment variables (Production & Preview), add secrets:
     - `ADMIN_PASSWORD`: strong password for `/admin/` login
     - `ADMIN_SESSION_SECRET`: random 32+ character string for signing admin session cookies

## 3. GitHub Actions Auto-Deploy Setup

In your GitHub repository → Settings → Secrets and variables → Actions, add:
- `CLOUDFLARE_API_TOKEN` (Cloudflare API token with `Cloudflare Pages: Edit` permission)
- `CLOUDFLARE_ACCOUNT_ID` (your Cloudflare Account ID)

Every push to `main` runs `.github/workflows/deploy.yml`, builds `out/`, and deploys to Cloudflare Pages (including `functions/api/*`).

## 4. DNS Setup (When Owner Approves Going Live)

1. Point `saifurrehman.cv` nameservers at `ola.cv` to Cloudflare (or add CNAME/apex records as instructed by Cloudflare Pages Custom Domains).
2. Add `saifurrehman.cv` and `www.saifurrehman.cv` under Cloudflare Pages → Custom domains. SSL issues automatically.

## 5. Published Phase 2 Routes (Completed 2026-12-20)

- `/ats-cv/`
- `/europass-cv/`
- `/government-job-apply/`
- `/university-admission-apply/`
- `/scholarship-apply/`
- `/cover-letter-service/`
- `/linkedin-profile-optimisation/`
- `/about/`
- `/contact/`
- `/guides/`
