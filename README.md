# Life Wheel: Unga 2027 Progress Card

Give your life marks out of 10 in eight subjects. The lowest one becomes your one resolution for 2027.
Made by [@itsigni](https://www.instagram.com/itsigni/).

Live: https://workwithignatius-prog.github.io/LIFE-WHEEL/

Plain HTML, CSS and JavaScript. No build step, no AI cost: the result comes from the rules in `public/js/engine.js`.

## Run it

```bash
npm start   # http://localhost:4173
npm test
```

## Where things are

| File | What it holds |
|---|---|
| `public/js/config.js` | Sheet URL, handle, check date |
| `public/js/subjects.js` | The eight subjects, remarks and promises |
| `public/js/copy.js` | All other text, Tanglish and English |
| `public/js/engine.js` | How the focus subject is picked |
| `public/js/wheel.js` | The wheel and the Story image |
| `public/js/app.js` | Screens and flow |
| `google-apps-script/Code.gs` | Saves rows to the Google Sheet |

## Google Sheet setup

The app works without this. It just does not save anything until the URL is in place.

1. Create a **new** Google Sheet named `Life Wheel submissions`. Keep it private.
2. Extensions → Apps Script. Replace what is there with `google-apps-script/Code.gs`, then Save.
3. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone**. Copy the `/exec` URL.
4. Open the URL in a browser. It should say `LIFE WHEEL backend is running.`
5. Paste the URL into `sheetUrl` in `public/js/config.js` and push to `main`.

If you change `Code.gs` later: Deploy → Manage deployments → Edit → New version. The URL stays the same.

## Putting it live

Every push to `main` runs the tests and then deploys `public/` to GitHub Pages
(Settings → Pages → Source must be **GitHub Actions**).

Add `?s=reel28` to a link to record where people came from in the Source column.

## Privacy choices

- Email is not asked for. The Sheet has the columns in case it is added later.
- The Story image shows only the resolution by default, with a wheel whose slices are re-ordered and
  off-scale, so nobody can read a mark from it. The Manasu mark is never on the image.
- This repo is public. Never put a password or API key in it.
