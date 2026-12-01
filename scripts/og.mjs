// npm run og:studio | og
// The link-preview card (public/og.jpg) is drawn with Remotion from the site's own components.
import { spawnSync } from "node:child_process";

const ENTRY = "src/remotion/index.ts";
const commands = {
  studio: ["studio", ENTRY],
  og: ["still", ENTRY, "OgCard", "public/og.jpg", "--image-format=jpeg", "--jpeg-quality=90"],
};

const args = commands[process.argv[2]];
if (!args) {
  console.error(`Usage: node scripts/og.mjs ${Object.keys(commands).join(" | ")}`);
  process.exit(1);
}

const result = spawnSync("npx", ["remotion", ...args, ...process.argv.slice(3)], { stdio: "inherit" });
process.exit(result.status ?? 1);
