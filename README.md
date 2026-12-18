# Celestine's Nkwobi: portfolio site

Static site. No database, no backend, no forms.

## Before launch
1. `main.js`: set `WHATSAPP_NUMBER` (digits only, with country code).
2. Add photos to `img/` as WebP (names are in `styles.css`): hero, menu-small, menu-regular, menu-party, gallery-1..4, plus og.jpg (1200x630).
   Strip EXIF/GPS first: `exiftool -all= *.jpg`, then `cwebp -q 78 in.jpg -o out.webp`.
3. `index.html`: replace the testimonial, hours and story placeholders (see EDIT comments).
4. Optional: self-host a display font in `img/../fonts/` and add `@font-face` (the CSP allows 'self' fonts only).

## Deploy
Cloudflare Pages or Netlify: connect the repo, no build command, publish directory = this folder. `_headers` applies automatically.
Enable 2FA on GitHub, host and registrar. Then test at securityheaders.com and observatory.mozilla.org.
