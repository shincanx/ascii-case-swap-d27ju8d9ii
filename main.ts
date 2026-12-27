import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = fs.readdirSync(input)[0];
const text = fs.readFileSync(input + "/" + file, "utf8");
const swapped = text.replace(/[a-zA-Z]/g, (letter) =>
  letter === letter.toUpperCase() ? letter.toLowerCase() : letter.toUpperCase()
);
fs.writeFileSync(output + "/" + file.replace(".in", ".out"), swapped);
