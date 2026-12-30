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
  for (const text of ["Ms. Urena", "Scholarship ($5,000)", ">3.81<"]) {
    if (!html.includes(text)) errors.push(`out/index.html is missing "${text}"`);
  }
  if (/\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}/.test(html)) errors.push("out/index.html looks like it has a phone number");
}for (const slug of ["money-coach", "already-yours"]) {
  const file = `out/work/${slug}.html`;
  if (!existsSync(file)) errors.push(`missing ${file}`);
  else if (!readFileSync(file, "utf8").includes("Active project")) errors.push(`${file} is missing the project update date`);
  if (!existsSync(`out/work/${slug}/og.png`)) errors.push(`missing share image for ${slug}`);
}
if (errors.length) {
  console.error("CHECK FAILED:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("CHECK PASSED");
