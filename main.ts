// One Pack, One Seriously Upgraded Bowl — entry program.
// Writes the complete upgraded instant-noodle recipe to /output/entry.txt.
// Gate: UTF-8 text, 1-1000 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `ONE PACK, ONE SERIOUSLY UPGRADED BOWL — Miso-Butter Ramen

Broth boost: 1 tsp miso, 1 tsp butter, 1 tsp soy sauce, 1/2 tsp chilli oil, lime juice.
Protein: 1 chicken thigh, sliced thin (or 100 g tofu).
Vegetables: 1 spring onion, sliced; a handful of baby spinach; 2 mushrooms, sliced.
Egg: 1 egg, boiled 6 minutes, halved. Toppings: sesame seeds, chilli flakes.

1. Boil 500 ml water; cook the noodles 2 minutes on medium heat. Drain, keep 100 ml water.
2. Fry the chicken 3 minutes a side on medium-high heat; rest 1 minute, slice.
3. Stir miso, butter, soy and chilli oil into the kept water; simmer 1 minute.
4. Add noodles, spinach and mushrooms; cook 1 minute.
5. Bowl up: noodles, broth, chicken, egg, spring onion, sesame.

Variations: swap miso for peanut butter and lime; swap chicken for sweetcorn and a fried egg.
Tips: (1) 2 minutes only — longer turns the noodles soggy. (2) Stir butter in off the boil so the broth stays silky. (3) Eat at once; the noodles drink the broth fast.`;

// Write the entry text to /output/entry.txt as explicit UTF-8.
function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, { encoding: "utf8" });
  console.log(`Wrote ${text.length} chars to /output/entry.txt`);
}

writeEntry(entry);
