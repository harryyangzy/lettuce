import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";

async function main() {
  const dir = path.join(process.cwd(), "figma-plugin");
  const html = fs.readFileSync(path.join(dir, "ui.html"), "utf-8");

  await esbuild.build({
    entryPoints: [path.join(dir, "code.ts")],
    bundle: true,
    outfile: path.join(dir, "code.js"),
    target: "es2017",
    define: {
      __html__: JSON.stringify(html),
    },
  });

  console.log("Built figma-plugin/code.js");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
