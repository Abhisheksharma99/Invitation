// npm run film:studio | film:render | film:og | card
// Wraps the Remotion CLI so the film gets a soundtrack only when one exists.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { PDFDocument } from "pdf-lib";

const ENTRY = "src/remotion/index.ts";
const commands = {
  studio: ["studio", ENTRY],
  render: ["render", ENTRY, "Invitation", "out/abhishek-weds-shveta.mp4", "--codec=h264", "--pixel-format=yuv420p", "--crf=23"] /* the pale ground needs more bits; this keeps the file near 10 MB for WhatsApp */,
  og: ["still", ENTRY, "OgCard", "public/og.jpg", "--image-format=jpeg", "--jpeg-quality=90"],
};

const CARD = "card/abhishek-weds-shveta.pdf";
const CARD_PAGES = 4; // CARD_PAGES in src/remotion/Card.tsx

const remotion = (args, env = {}) =>
  spawnSync("npx", ["remotion", ...args], { stdio: "inherit", env: { ...process.env, ...env } }).status ?? 1;

// The PDF card: each page is rendered as a picture at twice its size, so it looks
// the same in every phone's PDF viewer, and the pictures are bound into one file.
if (process.argv[2] === "card") {
  mkdirSync("card", { recursive: true });
  const card = await PDFDocument.create();
  for (let n = 1; n <= CARD_PAGES; n++) {
    const file = `card/page-${n}.jpeg`;
    const status = remotion(["still", ENTRY, `Card${n}`, file, "--image-format=jpeg", "--jpeg-quality=92", "--scale=2"]);
    if (status) process.exit(status);
    const picture = await card.embedJpg(readFileSync(file));
    const page = card.addPage([540, 960]);
    page.drawImage(picture, { x: 0, y: 0, width: 540, height: 960 });
    rmSync(file);
  }
  card.setTitle("Abhishek weds Shweta");
  writeFileSync(CARD, await card.save());
  console.log(`Wrote ${CARD}`);
  process.exit(0);
}

const args = commands[process.argv[2]];
if (!args) {
  console.error(`Usage: node scripts/film.mjs ${Object.keys(commands).join(" | ")} | card`);
  process.exit(1);
}

// The film's own soundtrack first (scripts/film-music.py makes one), else the site's music, else silence.
const audio = ["audio/film.mp3", "audio/wedding.mp3"].find((file) => existsSync(`public/${file}`)) ?? "";
console.log(audio ? `Soundtrack: public/${audio}` : "No soundtrack in public/audio: rendering silent.");

process.exit(remotion([...args, ...process.argv.slice(3)], { REMOTION_FILM_AUDIO: audio }));
