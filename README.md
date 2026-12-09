# soundshoredistillery.com

Static copy of the Sound Shore Distillery website, moved off Wix. Plain HTML, CSS and JavaScript: there is no build step, and whatever is on `main` is what gets served.

The live site is served by GitHub Pages at `https://yuxt.github.io/soundshoredistillery.com/` until the domain is moved (see below).

## How it matches the original

Every position, size, font, color and background was measured from the original Wix pages, so each page renders like the original at the same sizes.

- **Two layouts per page, like Wix:** a desktop layout on a 980px grid, and a separate 320px phone layout that the phone scales to its screen. A small script at the top of each page picks the phone layout on phones. Add `?view=m` or `?view=d` to any address to force one.
- **Behavior copied from the original:**
  - The header stays pinned and fades out while you scroll down.
  - The menu panel slides in from the right.
  - The slideshows advance on the original's timing.
  - The hero images use layered parallax, with the same formula as the original's Rellax script.
  - Entrance animations use the original's keyframes and timing.
  - Pages crossfade when you move between them.
  - The 21+ prompt appears once per visit.

## Preview on your machine

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Move the domain

As of December 9, 2026, the domain is registered at Network Solutions (paid through October 22, 2028). Its nameservers are Wix's, and its mail goes to Google. **Move DNS before cancelling anything at Wix, or email on the domain could stop.**

1. Add the domain to the new DNS host (for example Cloudflare). Check that every record came across, including all MX and TXT records for mail.
2. In the new DNS host, set the website records:

   | Type  | Name  | Value             |
   |-------|-------|-------------------|
   | A     | `@`   | `185.199.108.153` |
   | A     | `@`   | `185.199.109.153` |
   | A     | `@`   | `185.199.110.153` |
   | A     | `@`   | `185.199.111.153` |
   | CNAME | `www` | `yuxt.github.io`  |

3. In the repo, go to Settings > Pages, and set the custom domain to `www.soundshoredistillery.com`.
4. At Network Solutions, change the nameservers to the new DNS host's.
5. When the certificate is ready, turn on "Enforce HTTPS" in Settings > Pages.
6. Check that the site loads and that email to the domain still arrives. Then turn off Wix auto-renewal.

## What differs from the Wix site

- **Shop:** "Order online" and "Buy now" go to pages that redirect, because the Wix shop was password-locked and goes away with Wix.
- **Menu:** the cart icon and the "Login" button are left out of the menu, because both depended on Wix accounts.
- **Mailing list:** the sign-up form opens the visitor's email app, addressed to carly@soundshoredistillery.com, because there is no server to collect sign-ups.
- **Instagram:** the original's Instagram feed had stopped loading and left a blank section. It now shows the account's 12 latest posts, each linking to the post. The images are stored in `assets/ig`, so the grid won't update by itself.
- **Redirects:** `/shop`, `/copy-of-home`, `/book-online`, `/terms-old` and the two product pages go to the nearest live page.
- **Fonts:** Avenir Next LT Pro (Monotype) and Neo Zapeline Sans (Alphabeta) are the site owner's licensed font files, the same ones that were uploaded to Wix. Wix's own library fonts (Avenir 35 Light, Avenir 85 Heavy) are replaced by the closest Avenir Next LT Pro weights.

## Where things are

- `index.html` and one folder per page. Each page holds both layouts: `<div class="V vd">` (desktop) and `<div class="V vm">` (phone).
- `assets/site.css`, `assets/site.js`: shared styling, the menus, slideshows, parallax, animations and the 21+ prompt
- `assets/m`: images, converted to WebP
- `assets/fonts`: the web fonts
- `assets/terms.html`: the terms document embedded on the Terms page

Elements are positioned exactly, so a text edit that changes a paragraph's length can overlap what's below it. Edit the same text in both layouts.
