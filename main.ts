const fs = require("fs");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir)[0];
const data = fs.readFileSync(inputDir + "/" + name);
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) data[i] = b ^ 32;
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputDir + "/" + name.replace(".in", ".out"), data);
