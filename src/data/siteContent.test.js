import { describe, expect, it } from "vitest";
import {
  countContentChanges,
  getPath,
  getPublishedContent,
  setPath,
  validateSiteContent,
} from "./siteContent.js";

describe("siteContent", () => {
  it("loads the published copy used by the public pages", () => {
    const content = getPublishedContent();
    expect(content.home.heroTitle).toMatch(/Sub-3/);
    expect(content.values).toHaveLength(5);
    expect(content.posts).toHaveLength(3);
    expect(content.recipes).toHaveLength(3);
  });

  it("reads and writes nested copy by path", () => {
    const content = getPublishedContent();
    expect(getPath(content, "about.body.1")).toMatch(/finish line/);
    const next = setPath(content, "home.heroTitle", "A new headline");
    expect(next.home.heroTitle).toBe("A new headline");
    expect(content.home.heroTitle).not.toBe("A new headline");
    expect(countContentChanges(content, next)).toBe(1);
  });

  it("rejects a save that changes the site name or drops a post", () => {
    const content = getPublishedContent();
    expect(() => validateSiteContent({ ...content, site: { ...content.site, name: "MESC" } })).toThrow(
      /site name/i,
    );
    expect(() => validateSiteContent({ ...content, posts: content.posts.slice(0, 2) })).toThrow(
      /same number of items/,
    );
  });
});
