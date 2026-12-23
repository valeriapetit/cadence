# Privacy review (CAD-5)

Checked on 2026-12-23. The rule: health data never leaves the phone. The only outside request allowed is the Open Food Facts lookup, and it sends an ingredient name only.

| What | Where it goes | What it sends |
|---|---|---|
| Routine, goal, weight, waist, body fat, height, supplements, plans, workouts | `localStorage` on the phone (`cadence.v1`) | Nothing |
| "Save a copy of my data" | A file the person saves themselves (share sheet or download) | Nothing, unless they choose to send the file |
| Open Food Facts lookup (only when the person taps it while importing a recipe) | world.openfoodfacts.org | One ingredient name per request, such as "tahini" |
| "Found a bug? Have an idea?" | Opens GitHub in a new tab | The app version only |
| Tip jar | Opens PayPal or copies an e-mail address | The amount the person picks |

## How it's enforced

- A Content-Security-Policy in `index.html` makes the browser block any connection except to this site and `world.openfoodfacts.org`. A new tracker, font or analytics script would be refused.
- There are no outside fonts, images, scripts or analytics.
- An automatic test, "privacy: … sends nothing anywhere", saves health numbers, visits every tab, and checks that no request leaves the site. It also checks that the browser refuses a request to another host.
