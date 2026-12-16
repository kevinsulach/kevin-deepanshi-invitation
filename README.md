# Kevin & Deepanshi — Ribbon Pull Save the Date

A simple, mobile-first invitation made with React, Vite and Tailwind. Tap or pull the burgundy ribbon to slide the three photos out of the ivory pocket and uncover the date. Scroll below the strip for the countdown, the invitation card with families and celebrations, and the venue.

Music starts softly when the ribbon is pulled. The **Music** button in the top-right corner pauses or plays it at any time. Gold sparkles and little hearts drift down across the page, and are hidden for guests who prefer reduced motion.

**Live site:** https://kevinsulach.github.io/kevin-deepanshi-invitation/ — every push to `main` rebuilds and redeploys it through `.github/workflows/deploy.yml`.

## Personalize

- Edit `src/config.ts` for the names, date and time, venue, address, families, celebration line, text and links.
- Use ISO 8601 with a time-zone offset for `dateISO` and `endISO`, such as `2027-01-22T12:00:00+05:30`, and set `timeZone` to the wedding's IANA time zone. Use `null` for a date that is not confirmed yet.
- Replace the three square photos in `public/images/` (`strip-1.jpg`, `strip-2.jpg`, `strip-3.jpg`). 640 × 640 JPGs work well; keep faces near the centre. The middle photo (`strip-2.jpg`) is the one visible through the closed pocket. You can change the filenames in `src/config.ts`.
- Background music is `public/music/wedding.mp3`. Change `music` and `musicVolume` in `src/config.ts`, or set `music` to `""` to hide the Music button. Browsers only allow sound after a tap or click, so playback begins when the ribbon is opened.
- `schedule` in `src/config.ts` powers the **Celebrations** card, with a tab for each side of the family. Each side lists its days (`date` as `YYYY-MM-DD`, `title`, optional `subtitle` / `tagline`), timed `items`, and a `venue` with an optional `mapUrl`. A day with no `items` shows its `note` instead (for example "Time & venue to be announced").
- The WhatsApp link preview is configured in `index.html`: `og:image` points to `public/images/share-card.jpg` (1200 × 630). If the site moves to a new address, update those absolute URLs and `siteUrl` in `src/config.ts`. The footer also has a **Share on WhatsApp** button that uses `siteUrl`.
- Optionally add a `replyUrl` for collecting guest addresses, or a contact email. Without a reply link, guests can download a calendar entry. The site does not store guest information.
- Set `onkar`, `blessing`, `families`, `familiesIntro`, `familiesRequest`, `celebrations`, `celebrationsLabel` or `closingNote` to `""` / an empty list to hide any part of the invitation card.

The artwork is original SVG and CSS, with typography from Pinyon Script and Cormorant Garamond (licenses in `public/licenses/`).

## Preview

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Publish

1. Create a repository for this invitation.
2. Upload the extracted project files to the repository root, including `.github/workflows/deploy.yml`. Do not upload `node_modules`, `dist`, or the zip itself.
3. Set **Settings > Pages > Source** to **GitHub Actions**. If the first build ran before you changed the source, run **Deploy Wedding Invitation to GitHub Pages** again from **Actions**.
4. After deployment succeeds, copy the site link from **Settings > Pages**.
