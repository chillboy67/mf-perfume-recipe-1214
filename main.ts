// DIY inspired-by perfume recipe: base and heart first, citrus last.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Parisian Morning — an original inspired-by blend (not the original), 30 ml spray.
You need: 24 ml perfumer's alcohol (or 190-proof vodka), 5 ml distilled water, 1 ml glycerin, a dark spray bottle, droppers.
Drops: Sicilian orange 18, bergamot 14, May rose 12, jasmine 10, lychee fragrance oil 8, patchouli 6, vetiver 4, vanilla 6, white musk fragrance oil 10.
1. Add the base oils (patchouli, vetiver, vanilla, white musk), then the heart (rose, jasmine, lychee); swirl 30 seconds so the floral middle anchors first.
2. Pour in the alcohol, then the water and glycerin; shake gently.
3. Add the citrus last — orange, then bergamot — so the bright opening stays on top; shake again.
4. Rest 48 hours in a dark cupboard, shaking daily. Patch-test, then spray pulse points.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
