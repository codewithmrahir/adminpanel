# MiniTV Pro APK Download Portal

Pure static, dark-luxury APK download website ready for **Cloudflare Pages** (Drag-and-Drop or Wrangler CLI), **Netlify**, or **GitHub Pages** with zero build step.

## Releasing a New Version (`config.js`)

1. Place your new `.apk` file inside `downloads/` (e.g. `MiniTV_Pro_v5.0.apk`).
2. Open `config.js` and edit the top `RELEASE` block (`versionNumber`, `versionFull`, `releaseDate`, `apkFileSize`, `apkFileName`, and optional external `apkUrl`).
3. Everything else on the site (header, hero, download button, stats, QR code, marquee, features, and install steps) updates automatically.

## Deploy to Cloudflare Pages (Direct Upload)

1. Go to Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Drag and drop the `apk-download-portal` folder and click **Deploy site**.
3. Note: Cloudflare Pages supports individual files up to **25 MiB**. If your APK exceeds 25 MiB, host the `.apk` on Cloudflare R2 or GitHub Releases and set its direct URL in `apkUrl` inside `config.js`.
