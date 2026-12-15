# Prince Richard & Princess Precious | Royal Day — Wedding Invitation Website

Live address (once published): **https://gocportfolio.github.io/rp2026/**
Wedding: Saturday, 26 December 2026 · 9:30 AM (Africa/Lagos) · hashtag **#26.12.26**

---

## 1. What is in this folder

| File | What it is |
|---|---|
| `index.html` | The page structure. You almost never need to touch this. |
| `styles.css` | Colours (top of the file, in `:root`) and layout. |
| `script.js` | **`CONFIG` at the very top holds ALL the words and settings.** |
| `google-apps-script.gs` | Paste into Google Sheets: saves RSVPs, makes entry codes work at the gate. |
| `assets/` | Photos (`g1`–`g8` + `-sm` thumbnails), hero slides (`hero-1/2/3.webp`), envelope photo (`envelope-card.webp`), flowers, `music.mp3`, `og-image-2.jpg` (link preview), `qrcode.js` (QR maker). |

## 2. Editing words and settings

Open `script.js`. Everything between `const CONFIG = {` and the line `APP CODE (no need to edit below this line)` is yours to change: names, parents, date and time, venues and map links, colours, story, toast, phone numbers, bank details, FAQ, vendors, music and the RSVP address. Save, upload, refresh.

Things to double-check in `CONFIG` (see section 3).

## 3. Please confirm before sharing the link

These were assumptions or placeholders. Change them in `CONFIG`:

1. **Start time**: the printed card says **9:30 AM**, your brief said 10:00 AM. The site uses **9:30 AM** (`timeLabel` and `event.startISO`). Change both if 10:00 is right.
2. **Parents' lines**: taken from the printed card ("late Baba Ayuba Bajika (Ba’ashafa)" and "late Supol Chief Christopher Nimfas Vauyi (Myekori)"). Your brief spelled them differently (Ayuba Bashafa / Christopher Nimfas (Myekuri)).
3. **Phone numbers**: the site uses the brief (Call to RSVP 0803 966 6713, WhatsApp 0806 599 6844, coordinator 0814 426 6436). The printed card lists 0814 426 6436, 0806 599 6844 and 0706 371 9845.
4. **FAQ → Parking and Accommodation** answers are friendly defaults. Replace with the real details.
5. **Gift message** is a warm default. Bank details are exactly as you gave them (OPAY, RICHARD CHRISTOPHER, 8065996844).
6. **Fathers of the Day**: names only. The note about Rev. Dean Gilbert M. Nimfas’ role was not shown on the page; add a line if you want it.
7. **Story** was shortened from your long text and the `[1][2]` reference marks removed. The closing paragraph is yours; the stray word "send" at the very end was dropped.
8. **Music**: `assets/music.mp3` is your supplied track, compressed to about 48 kbps stereo (section 8 has the command to redo it). Make sure you have the right to use the song.
9. **Hero slider** shows three photos (`hero-1`, `hero-2`, `hero-3`). Swap them in `CONFIG.hero.slides`.

## 3b. QR entry passes (new)

1. A guest who chooses **Joyfully accept** and submits gets a **unique entry pass**: a QR code and a code like `RP26-K7M2Q9XA`.
2. They can **download or share** it, and the site remembers it on their phone ("Show my saved entry pass").
3. The same code is saved in your **RSVPs** sheet (column B).
4. On the wedding day, staff **scan the QR with a normal phone camera**. It opens a page showing the guest's name and how many people the pass admits. Staff enter the **staff PIN** and tap **Check in**. The sheet records "Yes" and the time (columns H–J). A second scan shows **ALREADY CHECKED IN** in orange.
5. Headcount page: open `YOUR-EXEC-URL?mode=summary` and enter the PIN.

Set the PIN: in `google-apps-script.gs`, change `STAFF_PIN = 'CHANGE-ME'` to your own PIN. Check-in stays switched off until you do.

> **Your existing Apps Script must be updated.** The web address already in `CONFIG.rsvp.endpoint` is kept, but the code behind it must be replaced with the new `google-apps-script.gs` and **redeployed as a New version** (section 5), otherwise the QR codes will show but staff cannot verify them.

## 4. Photos

| Name | Used for |
|---|---|
| `hero-1/2/3.webp` | The sliding photos at the top (about 960px wide) |
| `envelope-card.webp` | The photo that slides out of the envelope (about 6:7) |
| `g1.webp … g8.webp` | Gallery (full size) and story photos |
| `g1-sm.webp … g8-sm.webp` | Gallery thumbnails (about 520px) |
| `floral-bouquet.webp`, `rings-rose.webp`, `rings-rose-sm.webp` | Card flowers and envelope sprig (transparent) |

To replace a photo, save the new one as WebP with **the same file name**, and keep the shape similar. If you add or remove gallery photos, edit `CONFIG.gallery` (id, width and height of full and thumb sizes, and a short description).

## 5. RSVP sheet (step by step)

1. Create a new **Google Sheet** (name it e.g. "Wedding RSVPs").
2. **Extensions → Apps Script**. Delete everything and paste the whole of `google-apps-script.gs`.
3. Change `STAFF_PIN`. Save.
4. **Deploy → New deployment → Web app**. Execute as **Me**, Who has access: **Anyone**. Deploy and allow permissions.
5. Copy the **Web app URL** ending in `/exec` and paste it into `CONFIG.rsvp.endpoint` in `script.js`.
6. Submit a real test RSVP on the site (accepting) and check a row appears. Scan the QR with your phone to test the gate page.
7. Any time you change the script: **Deploy → Manage deployments → pencil → Version: New version → Deploy**.

## 6. Link preview (WhatsApp, Facebook, Twitter)

The `<head>` of `index.html` already has the preview tags with the full address `https://gocportfolio.github.io/rp2026/` and the image `assets/og-image-2.jpg`. The preview text is exactly: "You are invited to celebrate our union in marriage."

If the address ever changes (custom domain), update these **4 places** in `index.html`: `canonical`, `og:url`, `og:image`, `twitter:image`.

**Cache busting:** WhatsApp remembers old previews. Rename the image (e.g. `og-image-3.jpg`, and update the two image lines), or share the link with `?v=2` at the end, then use the **Facebook Sharing Debugger → Scrape Again**.

## 7. Guest links

Add `?guest=Name` to greet a guest on the envelope and invitation card and pre-fill the RSVP name. Spaces become `%20` and `&` becomes `%26`, for example:
`https://gocportfolio.github.io/rp2026/?guest=Mr%20%26%20Mrs%20Ibrahim`

Testing only: add `?nointro` to skip the envelope.

## 8. Music

Use only a song you have the right to use. To compress a different file to about 1.5 MB:

```
ffmpeg -i your-song.mp3 -b:a 48k -ac 2 assets/music.mp3
```

Music starts when the guest taps the seal. The speaker button (top right) mutes and remembers the choice.

## 9. Hosting (free)

**GitHub Pages** (your repo `GOCPortfolio/rp2026`): upload the *contents* of this folder to the repository root (so `index.html` is at the top), then **Settings → Pages → Branch: main / root → Save**. The site appears at `https://gocportfolio.github.io/rp2026/` after a minute.

**Netlify**: drag the folder onto app.netlify.com/drop. **Vercel**: import the repo or run `vercel` in the folder. (Update the 4 preview addresses if the address differs.)

**Custom domain**: add an A record (or CNAME `www` → `gocportfolio.github.io`) at your domain provider, set the domain in Pages settings, then update the 4 preview addresses and `siteUrl` in `CONFIG`.

## 10. Credits

Website: G.O.C | Brand Strategist × AI. The QR code maker (`assets/qrcode.js`) is the open-source *qrcode-generator* library (MIT licence).
