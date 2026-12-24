import { SITE_CONTENT_PATH, serializeSiteContent } from "../../src/data/siteContent.js";

const GITHUB_API = "https://api.github.com";

export function githubConfig(env = process.env) {
  return {
    token: env.GITHUB_TOKEN || "",
    repo: env.GITHUB_REPO || "fabioriverac/The-Long-Run",
    branch: env.GITHUB_BRANCH || "master",
  };
}

async function githubRequest(path, { token, method = "GET", body } = {}) {
  const response = await fetch(`${GITHUB_API}${path}`, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "the-long-run-edit-mode",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }
  return { ok: response.ok, status: response.status, data };
}

export async function commitSiteContent(content, env = process.env) {
  const { token, repo, branch } = githubConfig(env);
  if (!token) {
    return {
      published: false,
      githubReady: false,
      message:
        "Edits are saved on this phone as a draft. Add GITHUB_TOKEN in Vercel to publish saves.",
    };
  }

  const encodedPath = SITE_CONTENT_PATH.split("/").map(encodeURIComponent).join("/");
  const current = await githubRequest(`/repos/${repo}/contents/${encodedPath}?ref=${encodeURIComponent(branch)}`, {
    token,
  });

  if (!current.ok || !current.data?.sha) {
    const error = new Error("Could not read the current site copy from GitHub.");
    error.statusCode = current.status === 404 ? 404 : 502;
    throw error;
  }

  const putBody = {
    message: "Update site copy from Edit Mode",
    content: Buffer.from(serializeSiteContent(content), "utf8").toString("base64"),
    sha: current.data.sha,
    branch,
  };

  let saved = await githubRequest(`/repos/${repo}/contents/${encodedPath}`, {
    token,
    method: "PUT",
    body: putBody,
  });

  if (saved.status === 409 || saved.status === 422) {
    const latest = await githubRequest(`/repos/${repo}/contents/${encodedPath}?ref=${encodeURIComponent(branch)}`, {
      token,
    });
    if (!latest.ok || !latest.data?.sha) {
      const error = new Error("GitHub changed this file while saving. Try Save again.");
      error.statusCode = 409;
      throw error;
    }
    saved = await githubRequest(`/repos/${repo}/contents/${encodedPath}`, {
      token,
      method: "PUT",
      body: { ...putBody, sha: latest.data.sha },
    });
  }

  if (!saved.ok) {
    const error = new Error("GitHub did not accept the save. Try again in a moment.");
    error.statusCode = 502;
    throw error;
  }

  return {
    published: true,
    githubReady: true,
    message: "Saved — your live site will update in ~30 seconds.",
    commit: saved.data?.commit?.sha || "",
  };
}
