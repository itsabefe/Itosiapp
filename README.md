# Itosi landing page

Static site (HTML, CSS and a little JavaScript). No build step.

## Files
- `index.html`: the whole page (setup constants `SHEETS_URL` and `CONTACT_EMAIL` sit at the bottom)
- `404.html`: not-found page
- `fonts/`: self-hosted Syne and Onest
- `images/`: put `hero.webp` and `akure.jpg` here
- `google-apps-script.gs`: script that saves form responses to Google Sheets

## Working with branches
1. `main` is the live site. Do not edit it directly.
2. Start a change: `git checkout -b change/short-name`
3. Edit, then `git add . && git commit -m "What changed"` and `git push -u origin change/short-name`
4. Vercel builds a preview link for the branch. Review it.
5. When agreed, merge the branch into `main` (a pull request on GitHub). The live site updates itself.

## Test locally
Open the folder in VS Code and use Live Server, or run `python3 -m http.server 8000`.
