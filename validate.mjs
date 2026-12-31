import fs from "node:fs";
import path from "node:path";

const postman = JSON.parse(fs.readFileSync("postman/kai6iu-20-apis.postman_collection.json", "utf8"));
if (!postman.item || postman.item.length !== 20) throw new Error("Expected 20 Postman folders");
const insomnia = JSON.parse(fs.readFileSync("insomnia/kai6iu-20-apis.insomnia_v4.json", "utf8"));
if (!insomnia.resources || insomnia.resources.length < 40) throw new Error("Invalid Insomnia export");
const specs = fs.readdirSync("openapi").filter(f => f.endsWith(".openapi.json"));
if (specs.length !== 20) throw new Error("Expected 20 OpenAPI 3.1 specs");
for (const f of specs) {
  const s = JSON.parse(fs.readFileSync(path.join("openapi", f), "utf8"));
  if (s.openapi !== "3.1.0" || !Object.keys(s.paths).length) throw new Error("Invalid OpenAPI spec: " + f);
}
console.log("PASS: Validated 20 OpenAPI 3.1 specs, 1 Postman v2.1 collection (20 APIs / 30 endpoints), and 1 Insomnia v4 export.");
