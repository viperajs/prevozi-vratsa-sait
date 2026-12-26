# Превози Враца

Static site for www.prevozivratsa.com. Astro, strict TypeScript, Tailwind CSS v4. No PHP, no database, no cookies.

```
npm install
npm run dev        # local preview while editing
npm run package    # type-check, test, build, and create site-upload.zip
```

| To change | Edit |
| --- | --- |
| Phone, address, opening hours, reviews | `src/data/site.ts` |
| Service texts, page titles, descriptions | `src/data/services.ts` |
| Colours, fonts, text sizes | `src/styles/global.css` |
| Redirects and spam clean-up | `vercel.json` (Vercel), `public/.htaccess` (Bluehost) |

When content changes, update `UPDATED` in `src/data/site.ts`; it is the date Google sees in the sitemap.
If you add Google Analytics or ads, update `src/pages/biskvitki.astro` and add a consent banner first.

## Going live

The old WordPress site was hacked: it lists about 9,300 casino pages. Take it offline; do not build on it.

### On Vercel

`vercel.json` holds the redirects and the "gone" answers for the casino pages. Every push to `main` publishes the site.
Vercel's free Hobby plan is for personal or non-commercial use only, so a company site needs the Pro plan.

1. In Vercel, choose Add New > Project, import this repository, and press Deploy. No settings need changing.
2. Check the `.vercel.app` address. It is hidden from Google on purpose.
3. In the project, open Settings > Domains and add `www.prevozivratsa.com`. Add `prevozivratsa.com` too, redirecting to `www`.
4. In Bluehost, open the DNS records and change only these two, to the values Vercel shows you:
   the `A` record for `prevozivratsa.com` (`@`) and the `CNAME` record for `www`.
5. Do not change the nameservers, the `MX` record, or the `mail` record. Company email depends on them.
6. When the new site shows on the domain, back up the old WordPress in Bluehost, then delete its files and database.
   Change the Bluehost and FTP passwords. Keep the hosting account if you use its email.

### On Bluehost instead

`npm run package` creates `site-upload.zip`. `public/.htaccess` does the job of `vercel.json` there.

1. In cPanel, download a full backup (files and database). Keep it offline and do not restore it.
2. Change the Bluehost, FTP and WordPress passwords. Delete FTP accounts and cron jobs you do not recognise.
3. Turn on "Show hidden files" in File Manager. Empty the site's folder (usually `public_html`), including the old
   `.htaccess`. Keep `.well-known`, and any folder that belongs to another site or to email.
4. Upload `site-upload.zip` into that folder and extract it. Check that `.htaccess` is there.

### Check

Open the home page, one service page, and `/?feed=xmlsitemap1228`. The last one must say the page does not exist.

## Google

1. Open [Search Console](https://search.google.com/search-console) for `prevozivratsa.com`. Under Settings > Users,
   remove owners you do not recognise.
2. Under Sitemaps, delete the old entries and submit `https://www.prevozivratsa.com/sitemap.xml`.
3. Check "Security issues" and "Manual actions". If either lists a problem, request a review after the new site is live.
4. Use "URL inspection" > "Request indexing" for the home page and the five service pages.
5. Create or claim the Google Business Profile. Put the same address in `street` and `postalCode`, and the profile link in
   `profiles`, in `src/data/site.ts`.

`original/` is the untouched first version of the page. It is not part of the build.
