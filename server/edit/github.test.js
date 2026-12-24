import { afterEach, describe, expect, it, vi } from "vitest";
import { getPublishedContent } from "../../src/data/siteContent.js";
import { commitSiteContent, githubConfig } from "./github.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("githubConfig", () => {
  it("defaults the repo and branch for phone saves", () => {
    expect(githubConfig({})).toEqual({
      token: "",
      repo: "fabioriverac/The-Long-Run",
      branch: "master",
    });
  });
});

describe("commitSiteContent", () => {
  it("keeps a local draft when GITHUB_TOKEN is missing", async () => {
    const result = await commitSiteContent(getPublishedContent(), {});
    expect(result.published).toBe(false);
    expect(result.message).toMatch(/GITHUB_TOKEN/);
  });

  it("fetches the current SHA before writing the file", async () => {
    const fetchMock = vi.fn(async (url, options = {}) => {
      if (!options.method || options.method === "GET") {
        return {
          ok: true,
          status: 200,
          text: async () => JSON.stringify({ sha: "abc123" }),
        };
      }
      const body = JSON.parse(options.body);
      expect(body.sha).toBe("abc123");
      expect(body.branch).toBe("master");
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ commit: { sha: "def456" } }),
      };
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await commitSiteContent(getPublishedContent(), {
      GITHUB_TOKEN: "test-token",
    });
    expect(result.published).toBe(true);
    expect(result.message).toMatch(/30 seconds/);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
