# soundshoredistillery.com

Static copy of the Sound Shore Distillery website, moved off Wix. Plain HTML, CSS and JavaScript: there is no build step, and whatever is on `main` is what gets served.

## Preview on your machine

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Put it on GitHub Pages

From this folder, with the GitHub CLI signed in (replace `OWNER` with your account, for example `yuxt`):

```sh
gh repo create OWNER/soundshoredistillery.com --public --source=. --push
gh api -X POST repos/OWNER/soundshoredistillery.com/pages -f 'source[branch]=main' -f 'source[path]=/'
```

The preview address is `https://OWNER.github.io/soundshoredistillery.com/`. All links are relative, so the site works there and on its own domain.

Do not set the custom domain until the preview looks right. Once it is set, GitHub redirects the preview address to the domain, which still points at Wix.

## Move the domain

As of December 6, 2026, the domain's nameservers are Wix's (`ns6.wixdns.net`, `ns7.wixdns.net`), and its mail goes to Google. **Move DNS before cancelling anything at Wix, or email on the domain could stop.**

1. Copy every DNS record from Wix to the new DNS host, including all MX and TXT records.
2. In the new DNS host, set the website records:

   | Type  | Name  | Value             |
   |-------|-------|-------------------|
   | A     | `@`   | `185.199.108.153` |
   | A     | `@`   | `185.199.109.153` |
   | A     | `@`   | `185.199.110.153` |
   | A     | `@`   | `185.199.111.153` |
   | CNAME | `www` | `OWNER.github.io` |

3. In the repo, go to Settings > Pages, and set the custom domain to `www.soundshoredistillery.com`.
4. At the domain's registrar, change the nameservers to the new DNS host.
5. When the certificate is ready, turn on "Enforce HTTPS" in Settings > Pages.
6. Check that the site loads and that email to the domain still arrives. Then turn off Wix auto-renewal.

## What differs from the Wix site

- **Removed:** "Order online" and "Buy now" buttons (the shop is behind a password), the mailing list form (needs a server), and the Instagram feed (it loaded empty).
- **Redirected:** `/shop`, `/copy-of-home`, `/book-online`, `/terms-old` and the two product pages go to the nearest live page.
- **Fonts:** Avenir and Neo Zapeline are commercial fonts, so they are not in this repo. Apple devices use their built-in Avenir; everything else gets Nunito Sans. Headings use Outfit. Both are under the Open Font License (see `assets/fonts`).

## Where things are

- `index.html` and one folder per page
- `assets/site.css`, `assets/site.js`: all styling, the menu, the slideshows and the 21+ prompt
- `assets/img`: images, converted to WebP

The header and footer are repeated in each page, so a change to either has to be made in all of them.
