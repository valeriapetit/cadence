/* Prep & Rep: sample recipes. The database is designed to grow: add a recipe by copying one block.
   id        unique, lowercase with dashes
   kind      dinner | breakfast | lunch | snack
   serves    portions the recipe makes (leftovers become tomorrow's lunch)
   on / off  hands-on and hands-off minutes (oven, simmer, slow cooker, fridge)
   method    sheet-pan | oven | slow-cooker | stovetop | no-cook
   tags      workout-night (cooks while you train), quick, prep-ahead, vegetarian, batch …
   prep      what can be done on prep day (optional)
   ing       [grams, food key from foods.js or null, English text, French text]
   steps     { en: [...], fr: [...] }
   Macros are not typed in: Prep & Rep works them out from foods.js. */
window.CADENCE_RECIPES = [
  {
    id: 'sheet-pan-chicken', kind: 'dinner', serves: 2, on: 10, off: 35, method: 'sheet-pan', tags: ['workout-night'],
    name: { en: 'Sheet-pan chicken, sweet potato & broccoli', fr: 'Plaque de poulet, patate douce et brocoli' },
    prep: { en: 'Cube the sweet potato and cut the broccoli; keep in a container.', fr: 'Coupe la patate douce en cubes et le brocoli en bouquets ; garde-les dans un contenant.' },
    ing: [[600, 'chicken-thigh', '600 g boneless chicken thighs', '600 g de hauts de cuisse désossés'], [500, 'sweet-potato', '2 sweet potatoes (500 g), cubed', '2 patates douces (500 g), en cubes'],
      [300, 'broccoli', '300 g broccoli florets', '300 g de bouquets de brocoli'], [20, 'olive-oil', '1½ tbsp olive oil', "1 ½ c. à soupe d'huile d'olive"], [0, null, '1 tsp smoked paprika, salt, pepper', '1 c. à thé de paprika fumé, sel, poivre']],
    steps: { en: ['Heat the oven to 220 °C (425 °F).', 'Toss everything on a lined sheet pan with the oil and spices.', 'Bake 35 min, turning once if you are around (no stress if not).'],
      fr: ['Préchauffe le four à 220 °C (425 °F).', "Mélange tout sur une plaque tapissée avec l'huile et les épices.", 'Cuis 35 min ; retourne une fois si tu es là (sinon, pas grave).'] }
  },
  {
    id: 'sheet-pan-salmon', kind: 'dinner', serves: 2, on: 10, off: 30, method: 'sheet-pan', tags: ['workout-night'],
    name: { en: 'Salmon, baby potatoes & green beans', fr: 'Saumon, grelots et haricots verts' },
    prep: { en: 'Halve the potatoes and trim the beans.', fr: 'Coupe les grelots en deux et équeute les haricots.' },
    ing: [[300, 'salmon', '2 salmon fillets (300 g)', '2 filets de saumon (300 g)'], [500, 'potato', '500 g baby potatoes, halved', '500 g de grelots, coupés en deux'],
      [250, 'green-beans', '250 g green beans', '250 g de haricots verts'], [15, 'olive-oil', '1 tbsp olive oil', "1 c. à soupe d'huile d'olive"], [30, 'lemon', '1 lemon', '1 citron'], [0, null, 'Dill, salt, pepper', 'Aneth, sel, poivre']],
    steps: { en: ['Heat the oven to 220 °C (425 °F).', 'Roast the potatoes with half the oil for 15 min.', 'Add the salmon and beans, the rest of the oil, lemon and dill. Roast 15 min more.'],
      fr: ['Préchauffe le four à 220 °C (425 °F).', "Rôtis les grelots avec la moitié de l'huile 15 min.", "Ajoute le saumon et les haricots, le reste de l'huile, le citron et l'aneth. Encore 15 min."] }
  },
  {
    id: 'slow-cooker-chili', kind: 'dinner', serves: 4, on: 15, off: 360, method: 'slow-cooker', tags: ['workout-night', 'batch'],
    name: { en: 'Slow-cooker turkey & black bean chili', fr: 'Chili mijoteuse à la dinde et aux haricots noirs' },
    prep: { en: 'Chop the onion and pepper; keep in a bag in the fridge, ready to tip in.', fr: "Hache l'oignon et le poivron ; garde-les dans un sac au frigo, prêts à verser." },
    ing: [[450, 'ground-turkey', '450 g lean ground turkey', '450 g de dinde hachée maigre'], [480, 'black-beans', '2 cans black beans, drained', '2 boîtes de haricots noirs, égouttés'],
      [796, 'canned-tomato', '1 large can diced tomatoes (796 ml)', '1 grosse boîte de tomates en dés (796 ml)'], [110, 'onion', '1 onion, chopped', '1 oignon, haché'],
      [150, 'bell-pepper', '1 bell pepper, chopped', '1 poivron, haché'], [0, null, '2 tbsp chili powder, 1 tsp cumin, salt', '2 c. à soupe de chili en poudre, 1 c. à thé de cumin, sel']],
    steps: { en: ['Before you leave: put everything in the slow cooker, break up the turkey with a spoon.', 'Cook on low 6 to 8 hours.', 'Stir, taste, add salt. Keep the extra portions for lunch.'],
      fr: ['Avant de partir : mets tout dans la mijoteuse et défais la dinde à la cuillère.', 'Cuis à basse température 6 à 8 heures.', 'Brasse, goûte, sale. Garde les portions en trop pour les lunchs.'] }
  },
  {
    id: 'tofu-tray', kind: 'dinner', serves: 2, on: 15, off: 30, method: 'oven', tags: ['workout-night', 'vegetarian'],
    name: { en: 'Crispy baked tofu & veggie tray with rice', fr: 'Plaque de tofu croustillant, légumes et riz' },
    prep: { en: 'Press and cube the tofu; cut the vegetables.', fr: 'Presse et coupe le tofu en cubes ; coupe les légumes.' },
    ing: [[400, 'tofu', '1 block extra-firm tofu (400 g)', '1 bloc de tofu extra-ferme (400 g)'], [300, 'bell-pepper', '2 bell peppers', '2 poivrons'], [300, 'zucchini', '1 large zucchini', '1 grosse courgette'],
      [15, 'olive-oil', '1 tbsp oil', "1 c. à soupe d'huile"], [30, 'soy-sauce', '2 tbsp soy sauce', '2 c. à soupe de sauce soya'], [150, 'rice', '¾ cup rice (dry)', '¾ tasse de riz (sec)']],
    steps: { en: ['Heat the oven to 220 °C (425 °F). Start the rice (rice cooker or pot, lid on).', 'Toss tofu and vegetables with oil and soy sauce on a lined tray.', 'Bake 30 min. Serve over the rice.'],
      fr: ['Préchauffe le four à 220 °C (425 °F). Lance le riz (autocuiseur ou casserole, couvercle fermé).', "Mélange le tofu et les légumes avec l'huile et la sauce soya sur une plaque tapissée.", 'Cuis 30 min. Sers sur le riz.'] }
  },
  {
    id: 'lentil-dal', kind: 'dinner', serves: 4, on: 10, off: 25, method: 'stovetop', tags: ['workout-night', 'vegetarian', 'batch'],
    name: { en: 'One-pot red lentil dal', fr: 'Dal de lentilles rouges en un chaudron' },
    prep: { en: 'Chop the onion. Rinse the lentils.', fr: "Hache l'oignon. Rince les lentilles." },
    ing: [[250, 'red-lentils', '1¼ cups red lentils (dry)', '1 ¼ tasse de lentilles rouges (sèches)'], [400, 'coconut-milk', '1 can coconut milk', '1 boîte de lait de coco'],
      [400, 'canned-tomato', '1 small can diced tomatoes', '1 petite boîte de tomates en dés'], [110, 'onion', '1 onion', '1 oignon'], [100, 'spinach', '3 handfuls spinach', '3 poignées d’épinards'],
      [150, 'rice', '¾ cup rice (dry)', '¾ tasse de riz (sec)'], [0, null, '2 tsp curry powder, salt, 3 cups water', "2 c. à thé de cari, sel, 3 tasses d'eau"]],
    steps: { en: ['Soften the onion in the pot, add curry powder.', 'Add lentils, coconut milk, tomatoes and water. Bring to a boil, lid on, lowest heat.', 'Simmer 25 min while you train. Stir in spinach. Serve with rice.'],
      fr: ["Fais revenir l'oignon dans le chaudron, ajoute le cari.", "Ajoute lentilles, lait de coco, tomates et eau. Porte à ébullition, couvre, feu au minimum.", "Laisse mijoter 25 min pendant ton entraînement. Ajoute les épinards. Sers avec du riz."] }
  },
  {
    id: 'meatball-tray', kind: 'dinner', serves: 3, on: 15, off: 25, method: 'sheet-pan', tags: ['workout-night'],
    name: { en: 'Turkey meatball tray bake with feta', fr: 'Boulettes de dinde au four, tomates et feta' },
    prep: { en: 'Roll the meatballs and keep them covered in the fridge (up to 2 days).', fr: "Roule les boulettes et garde-les couvertes au frigo (jusqu'à 2 jours)." },
    ing: [[500, 'ground-turkey', '500 g ground turkey', '500 g de dinde hachée'], [50, 'egg', '1 egg', '1 œuf'], [40, 'oats', '½ cup oats', "½ tasse de flocons d'avoine"],
      [300, 'tomato', '300 g cherry tomatoes', '300 g de tomates cerises'], [300, 'zucchini', '1 large zucchini', '1 grosse courgette'], [60, 'feta', '60 g feta', '60 g de feta'], [0, null, 'Oregano, salt, pepper', 'Origan, sel, poivre']],
    steps: { en: ['Heat the oven to 210 °C (410 °F).', 'Mix turkey, egg, oats and oregano; roll 15 meatballs onto a tray with the tomatoes and zucchini.', 'Bake 25 min, crumble the feta on top.'],
      fr: ['Préchauffe le four à 210 °C (410 °F).', "Mélange dinde, œuf, avoine et origan ; roule 15 boulettes sur une plaque avec les tomates et la courgette.", 'Cuis 25 min, émiette la feta sur le dessus.'] }
  },
  {
    id: 'chickpea-cauli', kind: 'dinner', serves: 3, on: 10, off: 30, method: 'sheet-pan', tags: ['workout-night', 'vegetarian'],
    name: { en: 'Roasted chickpeas & cauliflower, yogurt sauce, couscous', fr: 'Pois chiches et chou-fleur rôtis, sauce yogourt, couscous' },
    prep: { en: 'Cut the cauliflower; mix the yogurt sauce (yogurt, lemon, salt).', fr: 'Coupe le chou-fleur ; prépare la sauce (yogourt, citron, sel).' },
    ing: [[480, 'chickpeas', '2 cans chickpeas, drained', '2 boîtes de pois chiches, égouttés'], [600, 'cauliflower', '1 cauliflower', '1 chou-fleur'], [20, 'olive-oil', '1½ tbsp oil', "1 ½ c. à soupe d'huile"],
      [250, 'greek-yogurt', '1 cup Greek yogurt', '1 tasse de yogourt grec'], [30, 'lemon', '½ lemon', '½ citron'], [150, 'couscous', '¾ cup couscous (dry)', '¾ tasse de couscous (sec)'], [0, null, 'Cumin, paprika, salt', 'Cumin, paprika, sel']],
    steps: { en: ['Heat the oven to 220 °C (425 °F).', 'Toss chickpeas and cauliflower with oil and spices; roast 30 min.', 'Pour boiling water over the couscous, cover 5 min. Serve with the yogurt sauce.'],
      fr: ['Préchauffe le four à 220 °C (425 °F).', "Mélange pois chiches et chou-fleur avec l'huile et les épices ; rôtis 30 min.", "Verse de l'eau bouillante sur le couscous, couvre 5 min. Sers avec la sauce au yogourt."] }
  },
  {
    id: 'shrimp-stirfry', kind: 'dinner', serves: 2, on: 15, off: 0, method: 'stovetop', tags: ['quick'],
    name: { en: '15-minute shrimp & broccoli stir-fry', fr: 'Sauté de crevettes et brocoli en 15 minutes' },
    prep: { en: 'Cook the rice ahead; it fries better cold.', fr: "Cuis le riz d'avance ; il se saute mieux froid." },
    ing: [[350, 'shrimp', '350 g peeled shrimp', '350 g de crevettes décortiquées'], [300, 'broccoli', '300 g broccoli', '300 g de brocoli'], [150, 'bell-pepper', '1 bell pepper', '1 poivron'],
      [30, 'soy-sauce', '2 tbsp soy sauce', '2 c. à soupe de sauce soya'], [10, 'olive-oil', '2 tsp oil', "2 c. à thé d'huile"], [150, 'rice', '¾ cup rice (dry), cooked', '¾ tasse de riz (sec), cuit'], [0, null, 'Garlic, ginger', 'Ail, gingembre']],
    steps: { en: ['Heat the oil in a big pan, high heat.', 'Cook broccoli and pepper 4 min, add shrimp, garlic and ginger 3 min.', 'Add soy sauce. Serve over rice.'],
      fr: ["Chauffe l'huile dans une grande poêle, feu vif.", 'Saute brocoli et poivron 4 min, ajoute crevettes, ail et gingembre 3 min.', 'Ajoute la sauce soya. Sers sur le riz.'] }
  },
  {
    id: 'burrito-bowl', kind: 'dinner', serves: 2, on: 15, off: 0, method: 'stovetop', tags: ['quick', 'vegetarian'],
    name: { en: 'Egg & black bean burrito bowls', fr: 'Bols burrito aux œufs et haricots noirs' },
    prep: { en: 'Cook the rice ahead.', fr: "Cuis le riz d'avance." },
    ing: [[300, 'egg', '6 eggs', '6 œufs'], [240, 'black-beans', '1 can black beans, drained', '1 boîte de haricots noirs, égouttés'], [150, 'rice', '¾ cup rice (dry), cooked', '¾ tasse de riz (sec), cuit'],
      [120, 'salsa', '½ cup salsa', '½ tasse de salsa'], [150, 'avocado', '1 avocado', '1 avocat'], [40, 'cheddar', '40 g cheddar', '40 g de cheddar']],
    steps: { en: ['Warm the beans and rice.', 'Scramble the eggs.', 'Bowl it up with salsa, avocado and cheese.'],
      fr: ['Réchauffe les haricots et le riz.', 'Brouille les œufs.', "Monte les bols avec salsa, avocat et fromage."] }
  },
  {
    id: 'chicken-pasta', kind: 'dinner', serves: 3, on: 20, off: 10, method: 'stovetop', tags: ['quick'],
    name: { en: 'Chicken, spinach & parmesan pasta', fr: 'Pâtes au poulet, épinards et parmesan' },
    prep: null,
    ing: [[200, 'pasta', '200 g pasta (dry)', '200 g de pâtes (sèches)'], [400, 'chicken-breast', '2 chicken breasts (400 g)', '2 poitrines de poulet (400 g)'], [150, 'spinach', '5 handfuls spinach', "5 poignées d'épinards"],
      [30, 'parmesan', '30 g parmesan', '30 g de parmesan'], [10, 'olive-oil', '2 tsp olive oil', "2 c. à thé d'huile d'olive"], [8, 'garlic', '2 garlic cloves', "2 gousses d'ail"]],
    steps: { en: ['Boil the pasta.', 'Meanwhile, cook the sliced chicken in oil 8 min, add garlic.', 'Toss with pasta, spinach, a splash of pasta water and parmesan.'],
      fr: ['Fais cuire les pâtes.', "Pendant ce temps, cuis le poulet tranché dans l'huile 8 min, ajoute l'ail.", "Mélange avec les pâtes, les épinards, un peu d'eau de cuisson et le parmesan."] }
  },
  {
    id: 'coconut-ginger-chicken', kind: 'dinner', serves: 2, on: 10, off: 10, method: 'stovetop', tags: ['quick'],
    name: { en: 'Super-coconutty ginger & coriander chicken (or pork)', fr: 'Poulet (ou porc) ultra-coco, gingembre et coriandre' },
    prep: { en: 'Grate the ginger and slice the carrots ahead of time.', fr: "Râpe le gingembre et tranche les carottes d'avance." },
    ing: [[300, 'chicken-breast', '300 g chicken or pork, thinly sliced', '300 g de poulet ou de porc, en fines lanières'], [0, null, '1 tbsp fresh ginger, grated', '1 c. à soupe de gingembre frais, râpé'],
      [120, 'carrot', '1–2 carrots, julienned or thinly sliced', '1 ou 2 carottes, en julienne ou en fines tranches'], [0, null, '1 tsp ground coriander', '1 c. à thé de coriandre moulue'],
      [400, 'coconut-milk', '1 can full-fat coconut milk', '1 boîte de lait de coco entier'], [14, 'olive-oil', '1 tbsp neutral oil', "1 c. à soupe d'huile neutre"],
      [0, null, 'Salt', 'Sel'], [0, null, 'Garlic, lime, chili, fish sauce (all optional)', 'Ail, lime, piment, sauce de poisson (tous facultatifs)']],
    steps: { en: ['Heat the oil in a pan. Add the ginger (and garlic if using). Cook 30–60 seconds until fragrant.', 'Add the ground coriander and stir 10–15 seconds to toast it.',
        'Add the chicken or pork. Season lightly with salt and sear until just cooked.', 'Pour in the coconut milk and simmer 5–8 minutes, until slightly thick and glossy.',
        'Add the carrots and cook 2–3 minutes; keep them a little crisp.', 'Taste and add salt. Finish with lime juice or fish sauce if you like.', 'Serve with jasmine rice, rice noodles, or on its own.'],
      fr: ["Chauffe l'huile dans une poêle. Ajoute le gingembre (et l'ail si tu en mets). Cuis 30 à 60 secondes, jusqu'à ce que ça sente bon.", 'Ajoute la coriandre moulue et brasse 10 à 15 secondes pour la griller.',
        'Ajoute le poulet ou le porc. Sale légèrement et saisis juste assez pour le cuire.', 'Verse le lait de coco et laisse mijoter 5 à 8 minutes, jusqu’à ce que ce soit un peu épais et brillant.',
        'Ajoute les carottes et cuis 2 à 3 minutes ; garde-les un peu croquantes.', 'Goûte et sale. Termine avec du jus de lime ou de la sauce de poisson si tu veux.', 'Sers avec du riz jasmin, des nouilles de riz, ou tel quel.'] }
  },
  {
    id: 'overnight-oats', kind: 'breakfast', serves: 5, on: 10, off: 0, method: 'no-cook', tags: ['prep-ahead', 'batch', 'vegetarian'],
    name: { en: 'Protein overnight oats (5 jars)', fr: 'Gruau de nuit protéiné (5 pots)' },
    prep: { en: 'Fill 5 jars on prep day; they keep 5 days in the fridge.', fr: 'Remplis 5 pots le jour de préparation ; ils se gardent 5 jours au frigo.' },
    ing: [[200, 'oats', '2¼ cups rolled oats', "2 ¼ tasses de flocons d'avoine"], [750, 'greek-yogurt', '3 cups Greek yogurt', '3 tasses de yogourt grec'], [500, 'milk', '2 cups milk', '2 tasses de lait'],
      [50, 'chia', '5 tbsp chia seeds', '5 c. à soupe de graines de chia'], [375, 'berries', '2½ cups frozen berries', '2 ½ tasses de petits fruits surgelés'], [35, 'maple', '5 tsp maple syrup', "5 c. à thé de sirop d'érable"]],
    steps: { en: ['Line up 5 jars.', 'Divide oats, yogurt, milk, chia and maple syrup; stir.', 'Top with berries, lid on, fridge. Grab one each morning.'],
      fr: ['Aligne 5 pots.', "Répartis avoine, yogourt, lait, chia et sirop d'érable ; brasse.", 'Garnis de petits fruits, ferme, au frigo. Prends-en un chaque matin.'] }
  },
  {
    id: 'egg-muffins', kind: 'breakfast', serves: 6, on: 15, off: 20, method: 'oven', tags: ['prep-ahead', 'batch', 'vegetarian'],
    name: { en: 'Egg & veggie muffins (12, 2 per breakfast)', fr: 'Muffins aux œufs et légumes (12, 2 par déjeuner)' },
    prep: { en: 'Bake on prep day; they keep 5 days in the fridge, 30 s in the microwave.', fr: 'Cuis-les le jour de préparation ; 5 jours au frigo, 30 s au micro-ondes.' },
    ing: [[500, 'egg', '10 eggs', '10 œufs'], [225, 'cottage', '1 cup cottage cheese', '1 tasse de fromage cottage'], [100, 'spinach', '3 handfuls spinach', "3 poignées d'épinards"],
      [150, 'bell-pepper', '1 bell pepper, diced', '1 poivron, en dés'], [60, 'cheddar', '60 g cheddar', '60 g de cheddar'], [120, 'bread', '6 slices whole wheat bread (to go with)', '6 tranches de pain de blé entier (pour accompagner)']],
    steps: { en: ['Heat the oven to 180 °C (350 °F); oil a 12-cup muffin tin.', 'Whisk eggs and cottage cheese; add vegetables and cheese.', 'Fill the cups, bake 20 min. Cool, then fridge.'],
      fr: ['Préchauffe le four à 180 °C (350 °F) ; huile un moule à 12 muffins.', 'Fouette œufs et cottage ; ajoute légumes et fromage.', 'Remplis les moules, cuis 20 min. Laisse refroidir, puis au frigo.'] }
  },
  {
    id: 'salad-jars', kind: 'lunch', serves: 3, on: 15, off: 0, method: 'no-cook', tags: ['prep-ahead', 'batch'],
    name: { en: 'Tuna & chickpea salad jars (3)', fr: 'Salades en pot thon et pois chiches (3)' },
    prep: { en: 'Make on prep day: dressing at the bottom, greens on top. They keep 4 days.', fr: 'Prépare-les le jour de préparation : vinaigrette au fond, verdure sur le dessus. 4 jours au frigo.' },
    ing: [[240, 'tuna-can', '2 cans tuna, drained', '2 boîtes de thon, égoutté'], [240, 'chickpeas', '1 can chickpeas, drained', '1 boîte de pois chiches, égouttés'], [150, 'bell-pepper', '1 bell pepper', '1 poivron'],
      [200, 'tomato', '200 g cherry tomatoes', '200 g de tomates cerises'], [60, 'feta', '60 g feta', '60 g de feta'], [20, 'olive-oil', '1½ tbsp olive oil', "1 ½ c. à soupe d'huile d'olive"], [30, 'lemon', '½ lemon', '½ citron'], [60, 'spinach', '2 handfuls spinach', "2 poignées d'épinards"]],
    steps: { en: ['Shake oil, lemon and salt in each jar.', 'Layer chickpeas, tuna, pepper, tomatoes, feta, spinach.', 'Lid on, fridge. Shake into a bowl at lunch.'],
      fr: ["Agite huile, citron et sel au fond de chaque pot.", 'Superpose pois chiches, thon, poivron, tomates, feta, épinards.', 'Ferme, au frigo. Vide dans un bol au dîner.'] }
  },
  {
    id: 'yogurt-bowl', kind: 'snack', serves: 1, on: 2, off: 0, method: 'no-cook', tags: ['quick', 'vegetarian'],
    name: { en: 'Greek yogurt & berries', fr: 'Yogourt grec et petits fruits' },
    prep: null,
    ing: [[175, 'greek-yogurt', '¾ cup Greek yogurt', '¾ tasse de yogourt grec'], [75, 'berries', '½ cup berries', '½ tasse de petits fruits'], [7, 'honey', '1 tsp honey', '1 c. à thé de miel']],
    steps: { en: ['Spoon, top, eat.'], fr: ['Verse, garnis, mange.'] }
  },
  {
    id: 'protein-shake', kind: 'snack', serves: 1, on: 2, off: 0, method: 'no-cook', tags: ['quick'],
    name: { en: 'Banana protein shake', fr: 'Frappé protéiné à la banane' },
    prep: null,
    ing: [[30, 'whey', '1 scoop protein powder (30 g)', '1 mesure de protéine en poudre (30 g)'], [250, 'milk', '1 cup milk', '1 tasse de lait'], [118, 'banana', '1 banana', '1 banane']],
    steps: { en: ['Blend 20 seconds.'], fr: ['Mélange 20 secondes au mélangeur.'] }
  }
];
