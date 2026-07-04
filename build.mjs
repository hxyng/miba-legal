// Builds the public legal site (mibaapp.com) from docs/legal/*.md into
// dist/ — drag that folder into Cloudflare Pages (Direct Upload)
// to publish. Re-run after any edit to the markdown, then re-upload.
//
//   node scripts/legal-site/build.mjs

import { marked } from "marked";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "dist";

// Brand shell (matches the app's current design language: ink on white, Inter,
// canary accent, blue links). Self-contained — no external requests.
const shell = (title, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · MIBA</title>
<style>
  :root { --ink:#1c1c1e; --muted:#6e6e73; --line:#e8e8ec; --accent:#ffd02f; --link:#4262ff; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif; color:var(--ink); background:#fff; line-height:1.65; }
  header { border-bottom:3px solid var(--accent); }
  .bar { max-width:760px; margin:0 auto; padding:18px 24px; display:flex; align-items:baseline; gap:16px; }
  .bar a { color:var(--ink); text-decoration:none; }
  .brand { font-weight:700; font-size:20px; letter-spacing:.5px; }
  .bar nav { margin-left:auto; display:flex; gap:18px; font-size:14px; }
  .bar nav a { color:var(--muted); }
  main { max-width:760px; margin:0 auto; padding:40px 24px 80px; }
  h1 { font-size:34px; line-height:1.15; margin:0 0 6px; }
  h2 { font-size:22px; margin-top:2.2em; }
  h3 { font-size:17px; margin-top:1.8em; }
  a { color:var(--link); }
  li { margin:.35em 0; }
  blockquote { margin:1em 0; padding:12px 16px; background:#fafafa; border-left:3px solid var(--line); color:var(--muted); font-size:15px; }
  code { background:#f4f4f6; padding:1px 5px; border-radius:4px; font-size:.92em; }
  hr { border:none; border-top:1px solid var(--line); margin:2.5em 0; }
  table { border-collapse:collapse; width:100%; font-size:15px; display:block; overflow-x:auto; }
  th,td { border:1px solid var(--line); padding:8px 10px; text-align:left; vertical-align:top; }
  footer { max-width:760px; margin:0 auto; padding:24px; color:var(--muted); font-size:13px; border-top:1px solid var(--line); }
</style>
</head>
<body>
<header><div class="bar">
  <a class="brand" href="/">MIBA</a>
  <nav><a href="/terms/">Terms of Use</a><a href="/privacy/">Privacy Policy</a></nav>
</div></header>
<main>
${body}
</main>
<footer>© ${new Date().getFullYear()} Huy Nguyen, d/b/a MIBA · <a href="mailto:support@mibaapp.com">support@mibaapp.com</a></footer>
</body>
</html>
`;

function page(mdPath, outDir, title) {
  let md = readFileSync(mdPath, "utf-8");
  // Strip the repo-facing draft banner (leading "> …" blockquote lines before the
  // first heading) — lawyer notes stay in the repo, never on the public site.
  md = md.replace(/^(\s*>.*\n)+/, "");
  // Repo-relative links become site paths.
  md = md.replaceAll("./PRIVACY.md", "/privacy/").replaceAll("./TERMS.md", "/terms/");
  const html = shell(title, marked.parse(md));
  mkdirSync(join(OUT, outDir), { recursive: true });
  writeFileSync(join(OUT, outDir, "index.html"), html);
  console.log(`built /${outDir}`);
}

mkdirSync(OUT, { recursive: true });
page("TERMS.md", "terms", "Terms of Use");
page("PRIVACY.md", "privacy", "Privacy Policy");

writeFileSync(
  join(OUT, "index.html"),
  shell(
    "Legal",
    `<h1>MIBA</h1>
<p>Your whole closet, in your pocket. The MIBA iOS app is operated by Huy Nguyen, d/b/a MIBA (Oklahoma, USA).</p>
<ul>
  <li><a href="/terms/">Terms of Use</a></li>
  <li><a href="/privacy/">Privacy Policy</a></li>
</ul>
<p>Support: <a href="mailto:support@mibaapp.com">support@mibaapp.com</a><br>
Privacy requests: <a href="mailto:privacy@mibaapp.com">privacy@mibaapp.com</a><br>
Copyright notices (DMCA): <a href="mailto:dmca@mibaapp.com">dmca@mibaapp.com</a><br>
Legal (incl. arbitration opt-out): <a href="mailto:legal@mibaapp.com">legal@mibaapp.com</a></p>`,
  ),
);
console.log("built / (landing)");
