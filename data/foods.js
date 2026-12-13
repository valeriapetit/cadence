/* Cadence: nutrient table used to estimate macros per recipe.
   Each food: k = key, n = names to match (English and French, lowercase), v = [kcal, protein g, carbs g, fat g] per 100 g,
   optional: each = grams for one piece, cup = grams in one cup (240 ml), can = grams in one drained can, d = grams per ml.
   Values are typical per-100 g values of the kind published in Health Canada's Canadian Nutrient File (CNF, free and open:
   https://food-nutrition.canada.ca/cnf-fce/), raw unless the name says otherwise. They were entered by hand for this
   prototype and are estimates: checking each line against the CNF itself is on the to-do list (see README).
   To add a food: copy a line, give it a new key, its names and its values. */
window.CADENCE_FOODS = [
  // proteins
  { k: 'chicken-thigh', n: ['chicken thigh', 'chicken thighs', 'cuisse de poulet', 'cuisses de poulet', 'hauts de cuisse'], v: [121, 19.7, 0, 4.1], each: 110 },
  { k: 'chicken-breast', n: ['chicken breast', 'chicken breasts', 'poitrine de poulet', 'poitrines de poulet', 'chicken'], v: [110, 23, 0, 1.5], each: 200 },
  { k: 'ground-turkey', n: ['ground turkey', 'dinde hachée', 'turkey'], v: [150, 19, 0, 8] },
  { k: 'ground-beef', n: ['ground beef', 'boeuf haché', 'bœuf haché', 'beef'], v: [176, 20, 0, 10] },
  { k: 'pork-tenderloin', n: ['pork tenderloin', 'filet de porc', 'pork'], v: [120, 21, 0, 3.5] },
  { k: 'salmon', n: ['salmon', 'saumon'], v: [208, 20, 0, 13], each: 150 },
  { k: 'cod', n: ['cod', 'morue', 'white fish', 'poisson blanc'], v: [82, 18, 0, 0.7], each: 150 },
  { k: 'shrimp', n: ['shrimp', 'prawns', 'crevettes', 'crevette'], v: [85, 20, 0.2, 0.5] },
  { k: 'tuna-can', n: ['canned tuna', 'tuna', 'thon'], v: [116, 25.5, 0, 0.8], can: 120 },
  { k: 'tofu', n: ['firm tofu', 'extra firm tofu', 'tofu ferme', 'tofu'], v: [144, 15.8, 3, 8.7] },
  { k: 'tempeh', n: ['tempeh'], v: [192, 20, 7.6, 10.8] },
  { k: 'egg', n: ['eggs', 'egg', 'oeufs', 'œufs', 'oeuf', 'œuf'], v: [143, 12.6, 0.7, 9.5], each: 50 },
  { k: 'egg-white', n: ['egg whites', 'egg white', "blancs d'oeufs", "blancs d'œufs"], v: [52, 10.9, 0.7, 0.2], cup: 243 },
  { k: 'whey', n: ['protein powder', 'whey', 'poudre de protéine', 'protéine en poudre', 'scoop'], v: [400, 78, 8, 6], each: 30 },
  // dairy
  { k: 'greek-yogurt', n: ['greek yogurt', 'greek yoghurt', 'yogourt grec', 'yaourt grec', 'skyr'], v: [66, 10, 3.8, 1], cup: 245 },
  { k: 'yogurt', n: ['plain yogurt', 'yogurt', 'yogourt nature', 'yogourt', 'yaourt'], v: [63, 5.3, 7, 1.6], cup: 245 },
  { k: 'cottage', n: ['cottage cheese', 'fromage cottage'], v: [84, 11, 4.3, 2.3], cup: 225 },
  { k: 'milk', n: ['milk', 'lait'], v: [50, 3.3, 4.8, 2], d: 1.03 },
  { k: 'soy-milk', n: ['soy milk', 'boisson de soya', 'lait de soya'], v: [43, 3.3, 3, 1.8], d: 1.03 },
  { k: 'cheddar', n: ['cheddar', 'grated cheese', 'shredded cheese', 'fromage râpé'], v: [403, 24.9, 1.3, 33], cup: 113 },
  { k: 'mozzarella', n: ['mozzarella'], v: [254, 24.3, 2.8, 15.9], cup: 113 },
  { k: 'feta', n: ['feta'], v: [264, 14.2, 4.1, 21.3], cup: 150 },
  { k: 'parmesan', n: ['parmesan', 'parmigiano', 'parmesan râpé'], v: [392, 35.8, 3.2, 25.8], cup: 100 },
  { k: 'butter', n: ['butter', 'beurre'], v: [717, 0.9, 0.1, 81], d: 0.96 },
  // legumes
  { k: 'black-beans', n: ['black beans', 'haricots noirs'], v: [114, 7.5, 20.4, 0.4], can: 240, cup: 172 },
  { k: 'chickpeas', n: ['chickpeas', 'garbanzo', 'pois chiches'], v: [139, 7, 22.5, 2.6], can: 240, cup: 164 },
  { k: 'kidney-beans', n: ['kidney beans', 'haricots rouges'], v: [114, 7.8, 20.3, 0.5], can: 240, cup: 177 },
  { k: 'red-lentils', n: ['red lentils', 'lentilles rouges', 'lentils', 'lentilles'], v: [358, 24, 63, 2.2], cup: 190 },
  { k: 'edamame', n: ['edamame', 'fèves edamame'], v: [121, 11.9, 8.9, 5.2], cup: 155 },
  { k: 'hummus', n: ['hummus', 'houmous'], v: [166, 7.9, 14.3, 9.6] },
  // grains (dry unless said)
  { k: 'rice', n: ['white rice', 'basmati rice', 'jasmine rice', 'rice', 'riz basmati', 'riz blanc', 'riz'], v: [365, 7.1, 80, 0.7], cup: 185 },
  { k: 'brown-rice', n: ['brown rice', 'riz brun'], v: [367, 7.5, 76, 3.2], cup: 190 },
  { k: 'quinoa', n: ['quinoa'], v: [368, 14.1, 64, 6.1], cup: 170 },
  { k: 'oats', n: ['rolled oats', 'oats', 'oatmeal', "flocons d'avoine", 'avoine'], v: [379, 13.2, 67.7, 6.5], cup: 90 },
  { k: 'pasta', n: ['whole wheat pasta', 'pasta', 'penne', 'spaghetti', 'fusilli', 'orzo', 'pâtes', 'macaroni'], v: [371, 13, 75, 1.5], cup: 100 },
  { k: 'couscous', n: ['couscous'], v: [376, 12.8, 77, 0.6], cup: 175 },
  { k: 'tortilla', n: ['tortillas', 'tortilla', 'wraps', 'wrap'], v: [297, 9.7, 48, 7.5], each: 60 },
  { k: 'bread', n: ['whole wheat bread', 'bread', 'pain', 'pita'], v: [252, 12.5, 43, 3.5], each: 35 },
  { k: 'potato', n: ['baby potatoes', 'potatoes', 'potato', 'pommes de terre', 'patates', 'grelots'], v: [77, 2, 17, 0.1], each: 170 },
  { k: 'sweet-potato', n: ['sweet potatoes', 'sweet potato', 'patates douces', 'patate douce'], v: [86, 1.6, 20, 0.1], each: 200 },
  { k: 'gnocchi', n: ['gnocchi'], v: [150, 3.5, 33, 0.3] },
  // vegetables
  { k: 'broccoli', n: ['broccoli', 'brocoli'], v: [34, 2.8, 6.6, 0.4], cup: 90, each: 350 },
  { k: 'cauliflower', n: ['cauliflower', 'chou-fleur'], v: [25, 1.9, 5, 0.3], cup: 107, each: 600 },
  { k: 'green-beans', n: ['green beans', 'haricots verts'], v: [31, 1.8, 7, 0.2], cup: 110 },
  { k: 'bell-pepper', n: ['bell peppers', 'bell pepper', 'red pepper', 'peppers', 'poivrons', 'poivron'], v: [26, 1, 6, 0.3], each: 150, cup: 150 },
  { k: 'onion', n: ['red onion', 'onions', 'onion', 'oignons', 'oignon'], v: [40, 1.1, 9.3, 0.1], each: 110, cup: 160 },
  { k: 'garlic', n: ['garlic', 'ail', 'cloves', 'gousses'], v: [149, 6.4, 33, 0.5], each: 4 },
  { k: 'carrot', n: ['carrots', 'carrot', 'carottes', 'carotte'], v: [41, 0.9, 9.6, 0.2], each: 60, cup: 128 },
  { k: 'zucchini', n: ['zucchini', 'courgettes', 'courgette'], v: [17, 1.2, 3.1, 0.3], each: 200, cup: 124 },
  { k: 'spinach', n: ['baby spinach', 'spinach', 'épinards', 'bébés épinards'], v: [23, 2.9, 3.6, 0.4], cup: 30 },
  { k: 'kale', n: ['kale', 'chou frisé'], v: [35, 2.9, 4.4, 1.5], cup: 21 },
  { k: 'tomato', n: ['cherry tomatoes', 'grape tomatoes', 'tomatoes', 'tomato', 'tomates cerises', 'tomates', 'tomate'], v: [18, 0.9, 3.9, 0.2], each: 120, cup: 150 },
  { k: 'canned-tomato', n: ['diced tomatoes', 'crushed tomatoes', 'canned tomatoes', 'tomates en dés', 'tomates broyées', 'tomates en conserve'], v: [24, 1.2, 4.6, 0.2], can: 796, cup: 240 },
  { k: 'mushroom', n: ['mushrooms', 'champignons'], v: [22, 3.1, 3.3, 0.3], cup: 70 },
  { k: 'peas', n: ['green peas', 'frozen peas', 'peas', 'petits pois', 'pois verts'], v: [81, 5.4, 14.5, 0.4], cup: 145 },
  { k: 'corn', n: ['corn', 'maïs'], v: [86, 3.3, 19, 1.4], cup: 165 },
  { k: 'cabbage', n: ['coleslaw mix', 'cabbage', 'chou', 'salade de chou'], v: [25, 1.3, 5.8, 0.1], cup: 89 },
  { k: 'cucumber', n: ['cucumber', 'concombre'], v: [15, 0.7, 3.6, 0.1], each: 300 },
  { k: 'avocado', n: ['avocados', 'avocado', 'avocats', 'avocat'], v: [160, 2, 8.5, 14.7], each: 150 },
  // fruit
  { k: 'banana', n: ['bananas', 'banana', 'bananes', 'banane'], v: [89, 1.1, 22.8, 0.3], each: 118 },
  { k: 'berries', n: ['mixed berries', 'blueberries', 'berries', 'strawberries', 'raspberries', 'petits fruits', 'bleuets', 'fraises', 'framboises'], v: [50, 0.7, 12, 0.3], cup: 150 },
  { k: 'apple', n: ['apples', 'apple', 'pommes', 'pomme'], v: [52, 0.3, 13.8, 0.2], each: 180 },
  { k: 'lemon', n: ['lemon juice', 'lime juice', 'lemon', 'lime', 'jus de citron', 'citron', 'lime'], v: [22, 0.4, 6.9, 0.2], each: 45, d: 1 },
  // fats, nuts, sauces, sweet
  { k: 'olive-oil', n: ['olive oil', 'vegetable oil', 'canola oil', 'avocado oil', 'oil', "huile d'olive", 'huile de canola', 'huile'], v: [884, 0, 0, 100], d: 0.92 },
  { k: 'peanut-butter', n: ['peanut butter', 'beurre d’arachide', "beurre d'arachide", 'beurre de cacahuète'], v: [588, 25, 20, 50] },
  { k: 'almonds', n: ['almonds', 'amandes', 'nuts', 'noix'], v: [579, 21, 22, 50], cup: 140 },
  { k: 'chia', n: ['chia seeds', 'chia', 'graines de chia'], v: [486, 16.5, 42, 30.7] },
  { k: 'coconut-milk', n: ['coconut milk', 'lait de coco'], v: [230, 2.3, 5.5, 24], can: 400, d: 1 },
  { k: 'soy-sauce', n: ['soy sauce', 'tamari', 'sauce soya', 'sauce soja'], v: [53, 8, 4.9, 0.6], d: 1.1 },
  { k: 'salsa', n: ['salsa'], v: [36, 1.5, 7, 0.2], cup: 250 },
  { k: 'honey', n: ['honey', 'miel'], v: [304, 0.3, 82, 0], d: 1.42 },
  { k: 'maple', n: ['maple syrup', "sirop d'érable"], v: [260, 0, 67, 0.1], d: 1.33 },
  { k: 'broth', n: ['chicken broth', 'vegetable broth', 'stock', 'broth', 'bouillon'], v: [5, 0.6, 0.4, 0.2], d: 1 },
  { k: 'pesto', n: ['pesto'], v: [418, 5, 6, 42] },
  { k: 'curry-paste', n: ['curry paste', 'pâte de cari', 'pâte de curry'], v: [130, 2, 12, 8] }
];
/* Ingredients that count as zero (spices, herbs, salt, water). */
window.CADENCE_ZERO = ['salt', 'pepper', 'black pepper', 'paprika', 'smoked paprika', 'cumin', 'chili powder', 'chili flakes', 'oregano', 'thyme', 'rosemary', 'basil', 'parsley', 'cilantro', 'coriander', 'garam masala', 'turmeric', 'curry powder', 'cinnamon', 'ginger', 'water', 'vinegar', 'mustard', 'spices', 'seasoning', 'italian seasoning', 'garlic powder', 'onion powder', 'herbs', 'dill',
  'sel', 'poivre', 'paprika fumé', 'cumin', 'piment', 'origan', 'thym', 'romarin', 'basilic', 'persil', 'coriandre', 'curcuma', 'cari', 'cannelle', 'gingembre', 'eau', 'vinaigre', 'moutarde', 'épices', 'assaisonnement', 'fines herbes', 'aneth', 'ail en poudre'];
