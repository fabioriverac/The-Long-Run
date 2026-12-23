import { describe, expect, it } from "vitest";
import { getPhoto, getPostPhoto, getRecipePhoto, hasPhoto } from "./photosRepository.js";

describe("photosRepository", () => {
  it("returns filled page slots for Fabio's selected photos", () => {
    const hero = getPhoto("homeHero");
    expect(hero.src).toBe("/photos/home-hero.jpg");
    expect(hero.alt).toMatch(/mountain ridge/i);
    expect(hasPhoto(hero)).toBe(true);
  });

  it("leaves cooking and recipe slots empty for placeholders", () => {
    expect(getPhoto("cooking").src).toBe("");
    expect(hasPhoto(getPhoto("cooking"))).toBe(false);
    expect(getRecipePhoto("brown-butter-miso-pasta").src).toBe("");
    expect(getRecipePhoto("brown-butter-miso-pasta").label).toBe(
      "Brown butter miso pasta",
    );
  });

  it("looks up post slots by slug", () => {
    expect(getPostPhoto("twelve-weeks-of-consistency").src).toBe(
      "/photos/post-twelve-weeks.jpg",
    );
  });

  it("falls back cleanly for an unknown slot", () => {
    expect(getPhoto("missing-slot").src).toBe("");
    expect(getRecipePhoto("no-such-recipe").label).toBe("no-such-recipe");
  });
});
