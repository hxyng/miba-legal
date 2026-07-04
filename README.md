# MIBA legal site

Public Terms of Use and Privacy Policy for the MIBA iOS app, served at
[mibaapp.com](https://mibaapp.com) via Cloudflare Pages.

- `TERMS.md` / `PRIVACY.md` - document sources (canonical copies also live in the
  app repo at `docs/legal/`; keep in sync with `src/data/legal.ts`, the in-app copy)
- `build.mjs` - converts the markdown into the static site in `dist/`
- Cloudflare Pages build command: `npm run build`, output directory: `dist`

Pushing to `main` deploys automatically.
