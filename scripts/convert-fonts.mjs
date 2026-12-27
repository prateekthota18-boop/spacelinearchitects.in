import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import wawoff2 from "wawoff2";

const root = process.cwd();
const srcDir = path.join(root, "client-assets", "fonts");
const outDir = path.join(root, "src", "app", "fonts");

const fonts = [
  { input: "Lato-Light.ttf", output: "lato-300.woff2" },
  { input: "Lato-Regular.ttf", output: "lato-400.woff2" },
  { input: "Lato-Bold.ttf", output: "lato-700.woff2" },
];

await mkdir(outDir, { recursive: true });

for (const font of fonts) {
  const inputPath = path.join(srcDir, font.input);
  const outputPath = path.join(outDir, font.output);
  const ttf = await readFile(inputPath);
  const woff2 = await wawoff2.compress(ttf);
  await writeFile(outputPath, woff2);
  console.log(
    `Converted ${font.input} (${(ttf.length / 1024).toFixed(1)} KB) -> ${font.output} (${(woff2.length / 1024).toFixed(1)} KB)`
  );
}
