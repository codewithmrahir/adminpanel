Apni .apk file is folder ke andar rakhein (for example: MiniTV_Pro_v3.0.apk).
Uske baad root folder me `config.js` open karke:
  apkUrl: "downloads/MiniTV_Pro_v3.0.apk"
aur
  apkFileName: "MiniTV_Pro_v3.0.apk"
update kar dein.

Note (Cloudflare Pages users ke liye):
- Cloudflare Pages par har single file ka max size limit 25 MiB hai.
- Agar aapki APK 25 MiB se chhoti hai (jaise 9.26 MB), to aap isko seedhe `downloads/` folder me rakh kar Cloudflare Pages par deploy kar sakte hain.
- Agar APK 25 MiB se badi hai, to APK ko Cloudflare R2, GitHub Releases, ya kisi direct CDN par upload karke `config.js` me uska direct `https://...` link paste kar dein.
