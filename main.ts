// Writes one concrete Indonesian recipe to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Nasi Goreng Kampung (2 plates). Warm 2 tbsp oil in a wok over medium-high heat. Fry 2 smashed garlic cloves, 4 thinly sliced shallots and 2 red chilies 1–2 minutes until fragrant, then mash in 1/2 tsp toasted terasi (shrimp paste) for 20 seconds. Add 150g diced chicken thigh; stir-fry 3–4 minutes until just cooked through. Push aside, crack in 2 eggs and scramble until just set. Add 400g cold leftover jasmine rice, 1 tbsp kecap manis, 1/2 tsp salt and a pinch of white pepper; toss 2–3 minutes on high until the grains are hot, separate and lightly toasted, not wet. Taste: savoury-sweet, with shrimp-paste aroma. Serve at once with a fried egg, sliced cucumber and kerupuk. The wok should smell of caramelized shallot and kecap, and the rice should have a faint char.");
