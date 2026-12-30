# Life Wheel: Unga 2027 Progress Card

Give your life marks out of 10 in eight subjects. The lowest one becomes your one resolution for 2027.
The questions, their order, the reasons and the promise change with the person's life.
Made by [@itsigni](https://www.instagram.com/itsigni/).

Live: https://lifewheel.itsigni.com/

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
| `public/js/questions.js` | The personal part: taps, interests, questions, reasons and matching promises |
| `public/js/think.js` | The thinking part: guesses, follow-up questions, the order, and how subjects pull each other |
| `public/js/subjects.js` | The eight subjects, remarks and general promises |
| `public/js/copy.js` | All other text, Tanglish and English |
| `public/js/engine.js` | How the focus subject is picked |
| `public/js/wheel.js` | The wheel and the Story image |
| `public/js/app.js` | Screens and flow |
| `google-apps-script/Code.gs` | Saves rows to the Google Sheet |

## How the questions become personal

1. Seven taps: what they do, who is in their life, where they live, their days, what recharges them, up to three things
   they enjoy, and what is on their mind.
2. `think.js` picks its strongest hunch from the taps and says it as a guess. They answer "Correct" or "Illa".
   A guess they reject is never used again.
3. The subject on their mind comes first. After every mark the rest is put in order again. A question comes from,
   in this order: a guess they confirmed, an earlier mark (`FOLLOW_UPS`), or their taps (`QUESTIONS`).
   The line above it says why it is asked. Manasu comes last, so it can use everything else.
4. Halfway, a second guess comes from the first four marks. The result shows the guesses they confirmed and
   which weak subject pulls the focus down (`PULLS`).
5. For the lowest subject they tap what is holding it back. That reason brings its own promise and first step,
   and a second promise is built from what they enjoy (`likePromise`).

To change a question, edit `public/js/questions.js` or `public/js/think.js`. Every text is a `[Tanglish, English]` pair.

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

- Name, email and mobile are asked for and go only to the private Sheet and the person's own phone. They are never in
  the result link or the Story image. Message only people whose `Updates OK` column says `yes`.
- The Story image shows only the resolution by default, with a wheel whose slices are re-ordered and
  off-scale, so nobody can read a mark from it. The Manasu mark is never on the image.
- This repo is public. Never put a password or API key in it.
