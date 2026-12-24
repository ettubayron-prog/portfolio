import { existsSync, readFileSync } from "node:fs";

const errors = [];
for (const f of ["out/photo.jpg", "out/Bayron_Cruz_Resume.pdf", "out/og.png"]) {
  if (!existsSync(f)) errors.push(`missing ${f}`);
}
if (!existsSync("out/index.html")) {
  errors.push("missing out/index.html");
} else {
  const html = readFileSync("out/index.html", "utf8");
  for (const bad of ["LINKEDIN_URL", "{{", "Coming soon"]) {
    if (html.includes(bad)) errors.push(`out/index.html contains "${bad}"`);
  }
  if ((html.match(/Active project/g) ?? []).length < 2) errors.push("out/index.html is missing the project update dates");
  for (const text of ["Ms. Urena", "Scholarship ($5,000)", ">3.81<"]) {
    if (!html.includes(text)) errors.push(`out/index.html is missing "${text}"`);
  }
  if (/\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}/.test(html)) errors.push("out/index.html looks like it has a phone number");
}
if (errors.length) {
  console.error("CHECK FAILED:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("CHECK PASSED");
