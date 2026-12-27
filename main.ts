import fs from "fs";
const i = process.env.MAKEFUN_INPUT_DIR || "/input";
const o = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const f = fs.readdirSync(i)[0];
const d = fs.readFileSync(i + "/" + f);
fs.writeFileSync(o + "/" + f.replace(".in", ".out"), d.map((b) => (b | 32) > 96 && (b | 32) < 123 ? b ^ 32 : b));
