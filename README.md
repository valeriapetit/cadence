# Prep & Rep (alpha)

**Your week of meals and workouts, timed to your routine.** A personal trainer and home cook in your pocket, for very busy people.
Free, ad-free, private, and built only on open-source tools and open data.

👉 **Try it:** https://valeriapetit.github.io/prep-and-rep/ (open on your phone; add it to your home screen)

> ⚠️ **Alpha prototype.** Things will break, macros are estimates, and nothing here is medical advice.
> Found a bug or have an idea? Use **"Found a bug? Have an idea?"** at the bottom of the app, or open an [issue](../../issues/new/choose).

Current version: **alpha 0.1** (shown at the bottom of the app and added to every report).

## What it does
- **Setup in four taps**, every answer pre-filled: morning or night person; work days and when you leave and get home (or your shift); workout days, when and how long; prep day and goal. "Skip" uses the defaults.
- **A weekly plan timed to your routine.** On a workout night, a hands-off dish starts first, you train while it cooks, and you eat when it's ready: *"6:10 Start the sheet pan · 6:20 Train 45 min · 7:15 Eat"*. A slow-cooker dish starts before you leave. Quick dishes are cooked after training. Big batches turn into a leftovers night (no cooking).
- **Leftovers become tomorrow's lunch**, automatically. When there are none, a prep-ahead lunch (salad jars) fills in.
- **Prep day** shows what to make ahead for the next 7 days (breakfast jars, lunch jars, chopping for each dinner), about how long it takes, and a shopping list.
- **Today**: the next thing to do in big type, the day's timeline, the meals with their macros, and the day's total from the plan. No logging.
- **Protein**: a target from your weight and goal (general guide: 1.6 g/kg to get stronger, 1.8 to build muscle or lose fat, 1.2 otherwise), and a gentle nudge with one tap ("Add a protein snack every day") when the week is low.
- **Recipes database designed to grow**: ingredients, steps, hands-on and hands-off time, prep-ahead, tags, and estimated macros per portion. 16 sample recipes in English and French.
- **Import your recipes**: paste one recipe as text, or many as JSON. "Copy the ChatGPT prompt" gives ChatGPT the exact format to answer in. Ingredients not in the nutrient table are listed, and one tap can look them up on Open Food Facts (only the ingredient name is sent).
- **Me**: goal, body numbers (weight, height, optional body fat and waist; BMI with a note that it misreads people who build muscle), a simple supplements list with general information, their times in the plan, and a "check with a doctor or pharmacist" line.
- **Workouts tab**: the next workout in big type, with each exercise (home or gym version), sets × reps and one form tip. Move a workout to another day or time, or skip it, and the meals re-plan around it (nothing left cooking while you're at the gym). One tap marks it done. A simple strength A/B plan, or "my own program" (just the times). Adding your own program is on the roadmap.
- **Pick my meals** (Week tab): tick the dinners you want for this week or next, and the breakfast; Prep & Rep puts each one on the best night (hands-off dishes on workout nights) and fills the gaps.
- **Swap an ingredient**: tap ⇄ next to an ingredient in a recipe to swap it for a similar food (chicken for tofu, rice for quinoa…). Macros and the shopping list follow, and the swap stays for that recipe until you undo it.
- **Coaching, free to run**: short tips where they help (soreness, a balanced week, protein per meal), one goal question (lose fat / keep my muscle / build muscle) that sets protein and a rough calorie goal, and a waist-and-weight log with trend lines, stored only on your phone.
- **How you eat**: diet (everything, pescatarian, vegetarian, vegan), Canada's 11 priority allergens, and a quick food quiz (yes / from time to time / never). Allergens are never planned: Prep & Rep swaps the ingredient when it safely can (with a note on the recipe) or leaves the recipe out, reading both food keys and ingredient words in English and French.
- **Shifts that change**: in setup step 2, "Different hours some days?" lets any work day have its own leave and home times; the timeline follows.
- **Your own workout program**: one box per session, one exercise per line ("Squat 3×8"); sessions take turns on your workout days.
- **Vacation mode**: light, half or full break between two dates. Nothing to cook, two short hotel-room workouts on a half break, fast-food swaps, and the plan comes back on its own.
- **A copy of your data**: save everything to a file and restore it on a new phone, from Me or the first setup screen. No account, no server.
- **Change any meal**: tap a breakfast, lunch, dinner or snack in Today or Week, then "Change this meal" to pick another one for that day (or no snack). Leftovers and the shopping list follow.
- **French and English**, one tap to switch. Light and dark follow the phone.
- Tip jar (the same as Trajet's), Roadmap page (`roadmap.html`).

## Privacy
No account, no ads, no tracking, no analytics. Everything you enter (routine, goal, body numbers, supplements, your recipes) stays in your phone's browser (local storage) and never leaves it. **Me → Erase all my data on this phone** removes everything (tap twice).
The only network request the app can make is the optional Open Food Facts lookup, which sends ingredient names only.

## Macros: where the numbers come from
`data/foods.js` holds about 80 common foods with typical values per 100 g, of the kind published in Health Canada's free
[Canadian Nutrient File](https://food-nutrition.canada.ca/cnf-fce/). They were entered by hand for this prototype:
**checking each line against the CNF download is still to do** (the CNF site couldn't be reached from the build machine).
Missing foods can be looked up on [Open Food Facts](https://world.openfoodfacts.org) (ODbL) from the import screen.

## Add a recipe to the database
Copy a block in `data/recipes.js`. Each ingredient is `[grams, food key, English text, French text]`; macros are calculated, never typed.
To add a food, copy a line in `data/foods.js`.

## Run it yourself
Static files, no build: `index.html`, `roadmap.html`, `data/*.js`, `icons/`. Serve the folder from any web host.
Tests: `npm install`, then `npm test` (Playwright). If your Chromium doesn't match, `PW_CHROMIUM=/path/to/chrome npm test`.

## Credits
- Nutrient values: typical values in line with the Canadian Nutrient File, Health Canada (Open Government Licence – Canada)
- Optional lookups: Open Food Facts, ODbL
- Look and feel: the shared "Liquid Glass" design book of Trajet and Home Sweet Home
