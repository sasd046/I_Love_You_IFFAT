# Our Beautiful Journey — Shah Alam & Iffat

A static website (HTML + CSS + JavaScript). No server, no database, no login.

```
anniversary-website/
├── index.html      ← structure + the two love letters (search "LETTER")
├── style.css       ← colours, fonts, layout (colours are at the top)
├── script.js       ← gallery photos + captions, little messages (top of file)
├── images/         ← your photos
├── gifs/           ← animated Kath Golap GIFs
├── fonts/          ← Bengali + English fonts (so it looks right on every phone)
└── README.md
```

## 1. Publish on GitHub Pages (free) — step by step

1. Go to https://github.com and sign in.
2. Click **+** (top right) → **New repository**.
3. Repository name: use something nobody can guess, for example `sf-2026-x7k`.
   Choose **Public** (GitHub Pages is free for public repositories). Click **Create repository**.
4. On the new repo page click **uploading an existing file**.
5. Unzip this project on your computer. Open the unzipped folder, select **everything inside it**
   (`index.html`, `style.css`, `script.js`, and the folders `images`, `gifs`, `fonts`), and drag it all into the GitHub page.
   Important: `index.html` must be at the top level of the repository, not inside another folder.
6. Scroll down and click **Commit changes**.
7. Open the repo's **Settings** → **Pages** (left menu).
8. Under **Build and deployment** → **Source** choose **Deploy from a branch**.
   Branch: **main**, folder: **/ (root)**. Click **Save**.
9. Wait 1–3 minutes and refresh. The page will show your link:
   `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`
10. Open the link on your phone to check it, then send it to your wife.

Tip: if you change a file later, upload it again to the repo (same name) and wait a minute or two.

### Privacy note
GitHub Pages links are public: anyone who has the link can open the page and see the photos.
The page tells search engines not to list it, and a hard-to-guess repository name makes it very hard to find,
but please share the link only with her.

## 2. Replace or add photos

* Put new photos in `images/` using the **same filename** (for example `gallery-03.jpg`) and the website uses it automatically.
* Wedding photo (Stage 2): `images/wedding-main.jpg`
* Gallery (Stage 3): `images/gallery-01.jpg` … `gallery-10.jpg`
  To add more, copy a block inside `GALLERY` at the top of `script.js` and change the filename and captions.
  If a file is missing, it is skipped (nothing breaks).
* Kath Golap flower photos: `images/kath-golap-1.jpg` … `kath-golap-6.jpg`
* Night-sky background for the envelope page: `images/moon-night.jpg`
* Tip: keep each photo under ~400 KB (about 1400 px on the long side) so the page loads fast on mobile data.

## 3. Replace the GIFs

Files in `gifs/`: `kath-golap-bloom.gif`, `kath-golap-sway.gif`, `kath-golap-petals.gif`.
Put your own GIF with the same filename and it will play with its original animation.
(`kath-golap-petals.gif` is included but not used on a page yet.)

## 4. Edit the words

* Gallery captions and the "Little Things" cards → top of `script.js`
  (`GALLERY` and `MESSAGES`). Bengali and English are kept in separate lines.
* Welcome, story and final-screen text, and both love letters → `index.html`
  (search for `LETTER`; each paragraph is one `<p>`).
* Names and dates → search for them in `index.html`.
* Keep Bengali sentences fully Bengali and English sentences fully English.

## 5. Change colours

Top of `style.css`, in `:root { ... }`: `--navy`, `--white`, `--blush`, `--gold`.

## 6. Optional background music

Put an MP3 at `audio/music.mp3` (create the `audio` folder). A small ♪ button will appear at the top right.
Music never starts by itself; she has to tap the button. Only use music you have the right to use.

## 7. Test on your computer

Double-clicking `index.html` works for everything except the music button.
For a full test run `python3 -m http.server` inside the folder and open http://localhost:8000.
