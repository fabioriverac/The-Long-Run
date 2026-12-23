import { describe, expect, it } from "vitest";
import { getPhoto, getPostPhoto, getRecipePhoto, hasPhoto } from "./photosRepository.js";

describe("photosRepository", () => {
  it("returns empty page slots so the UI can show a placeholder", () => {
    const hero = getPhoto("homeHero");
    expect(hero.src).toBe("");
    expect(hero.label).toBe("Home hero");
    expect(hasPhoto(hero)).toBe(false);
  });

  it("looks up recipe and post slots by slug", () => {
    expect(getRecipePhoto("brown-butter-miso-pasta").label).toBe(
      "Brown butter miso pasta",
    );
    expect(getPostPhoto("twelve-weeks-of-consistency").src).toBe("");
  });

  it("falls back cleanly for an unknown slot", () => {
    expect(getPhoto("missing-slot").src).toBe("");
    expect(getRecipePhoto("no-such-recipe").label).toBe("no-such-recipe");
  });
});
