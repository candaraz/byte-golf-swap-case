f = require("fs");
n = f.readdirSync("/input")[0];
d = f.readFileSync("/input/" + n);
f.writeFileSync(
  "/output/" + n.replace("in", "out"),
  d.map((b) => ((b | 32) > 96 && (b | 32) < 123 ? b ^ 32 : b))
);
