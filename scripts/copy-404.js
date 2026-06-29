import { copyFileSync } from "node:fs";
import { resolve } from "node:path";

const index = resolve("dist/index.html");
const notFound = resolve("dist/404.html");

copyFileSync(index, notFound);
console.log("Created dist/404.html for SPA routing on GitHub Pages");
