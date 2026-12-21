const fs = require("node:fs");

const text = [
  "Good Girl, Inspired: Kitchen Perfumery",
  "Inspired-by only, not the original formula. Makes ~30 g.",
  "",
  "Weigh into clean glass:",
  "Almond extract 1.2 g",
  "Coffee extract 1.0 g",
  "Tuberose absolute (10%) 0.8 g",
  "Jasmine sambac absolute (10%) 1.2 g",
  "Tonka bean tincture 1.0 g",
  "Cacao extract 0.8 g",
  "Vanilla extract 1.5 g",
  "Perfumer's alcohol 22.5 g (or jojoba)",
  "Balance: almond/coffee top, tuberose/jasmine heart, tonka/cacao/vanilla base.",
  "",
  "Mixing and maceration:",
  "1. Stir tonka, cacao, vanilla, and coffee for 2 minutes.",
  "2. Add almond, then jasmine sambac and tuberose; stir until uniform.",
  "3. Add carrier slowly, stirring. Bottle in dark glass, near full.",
  "4. Macerate 14-21 days cool/dark. Shake gently daily week 1, then every 2-3 days. Rest 48h; filter if cloudy.",
  "5. Test at day 14; if harsh, cure to day 21.",
  "",
  "Safety: Patch-test a diluted drop inside elbow; wait 24h. Stop if red/itchy. External only; avoid eyes, broken skin, children, pregnancy. Keep alcohol from flame. Label/date.",
].join("\n");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text);
console.log(text);
