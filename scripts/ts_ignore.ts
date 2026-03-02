import { fsImpl } from "../src/platform/fs";
import { join } from "path";

const dir = "contracts/clients/";

async function main() {
  const files = (await fsImpl.readdir(dir))
    .filter((file) => file.endsWith(".ts"))
    .map((file) => join(dir, file));

  for (const file of files) {
    let content = await fsImpl.readFile(file, "utf8");
    if (content.includes("// @ts-nocheck")) {
      console.log(`@ts-nocheck already present in ${file}, skipping`);
      continue;
    }
    content = "// @ts-nocheck\n" + content;
    await fsImpl.writeFile(file, content, "utf8");
    console.log(`Added @ts-nocheck to ${file}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
