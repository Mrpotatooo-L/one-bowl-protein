// Dessert energy, gym math: one bowl, zero cooking, five minutes flat.
const fs = require("fs");
const path = require("path");

const line =
  "200g Greek yogurt, 30g chocolate whey, cocoa, raspberries, salted peanuts: " +
  "45g protein, fudge in five.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n");
console.log(line);
