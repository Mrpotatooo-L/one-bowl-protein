// One bowl, five minutes: grams up front so it reads like a recipe,
// protein total and the fudge payoff saved for the last five words.
const fs = require("fs");
const recipe = "200g Greek yogurt, 30g chocolate whey, cocoa, raspberries, salted peanuts: 45g protein, fudge in five.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", recipe + "\n", "utf8");
process.stdout.write(recipe + "\n");
