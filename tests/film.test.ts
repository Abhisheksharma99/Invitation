import { describe, expect, it } from "vitest";
import { FILM, FPS, SCENE_SECONDS, TOTAL_FRAMES, type Line } from "../src/remotion/schedule";

const isLine = (value: unknown): value is Line =>
  typeof value === "object" && value !== null && "text" in value && "at" in value && "settle" in value;

/** Every line of a scene, however it is nested. */
function linesOf(scene: unknown): Line[] {
  if (isLine(scene)) return [scene];
  if (scene && typeof scene === "object") return Object.values(scene).flatMap(linesOf);
  return [];
}

const scenes = [FILM.invocation, FILM.meeting, FILM.functions, FILM.venue, FILM.closing];

describe("the film", () => {
  it("has five scenes and runs sixty seconds", () => {
    expect(SCENE_SECONDS).toEqual([7, 16, 17, 8, 12]);
    expect(TOTAL_FRAMES).toBe(60 * FPS);
  });

  it("keeps every line readable for at least 1 s plus 0.3 s per word", () => {
    const tooShort: string[] = [];
    for (const scene of scenes) {
      for (const line of linesOf(scene)) {
        const words = line.text.trim().split(/\s+/).length;
        const readable = scene.seconds - (line.at + line.settle);
        const needed = 1 + 0.3 * words;
        if (readable < needed - 1e-9) tooShort.push(`${line.text}: ${readable.toFixed(2)}s of ${needed.toFixed(2)}s`);
      }
    }
    expect(tooShort).toEqual([]);
  });
});
