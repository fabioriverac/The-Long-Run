import { validateSiteContent } from "../../src/data/siteContent.js";
import {
  passcodesMatch,
  readCookie,
  requestIsSecure,
  sessionCookie,
  signSession,
  verifySession,
} from "../gym/session.js";
import { readBody, sendJson } from "../gym/http.js";
import { commitSiteContent, githubConfig } from "./github.js";

export function editEnv(env = process.env) {
  const accessKey = env.GYM_ACCESS_KEY || "";
  const sessionSecret = env.GYM_SESSION_SECRET || "";
  const github = githubConfig(env);
  return {
    accessKey,
    sessionSecret,
    configured: Boolean(accessKey && sessionSecret),
    githubReady: Boolean(github.token),
  };
}

function notConfiguredBody() {
  return {
    configured: false,
    authenticated: false,
    githubReady: false,
    message: "Edit Mode needs GYM_ACCESS_KEY and GYM_SESSION_SECRET on the server.",
  };
}

export async function handleEditStatus(req, res) {
  const env = editEnv();
  if (!env.configured) {
    sendJson(res, 200, notConfiguredBody());
    return;
  }
  const session = verifySession(readCookie(req), env.sessionSecret);
  sendJson(res, 200, {
    configured: true,
    authenticated: session.ok,
    githubReady: env.githubReady,
    message: session.ok ? "Signed in." : "Sign in to edit.",
  });
}

export async function handleEditLogin(req, res) {
  if (req.method !== "POST") {
    sendJson(res, 405, { message: "Use POST." });
    return;
  }
  const env = editEnv();
  if (!env.configured) {
    sendJson(res, 503, notConfiguredBody());
    return;
  }
  const body = await readBody(req);
  if (!passcodesMatch(body.passcode, env.accessKey)) {
    sendJson(res, 401, {
      configured: true,
      authenticated: false,
      githubReady: env.githubReady,
      message: "That passcode didn't match.",
    });
    return;
  }
  sendJson(
    res,
    200,
    {
      configured: true,
      authenticated: true,
      githubReady: env.githubReady,
      message: "Signed in.",
    },
    { "Set-Cookie": sessionCookie(signSession(env.sessionSecret), { secure: requestIsSecure(req) }) },
  );
}

export async function handleEditSave(req, res) {
  if (req.method !== "POST") {
    sendJson(res, 405, { message: "Use POST." });
    return;
  }
  const env = editEnv();
  if (!env.configured) {
    sendJson(res, 503, notConfiguredBody());
    return;
  }
  const session = verifySession(readCookie(req), env.sessionSecret);
  if (!session.ok) {
    sendJson(res, 401, {
      configured: true,
      authenticated: false,
      githubReady: env.githubReady,
      message: "Sign in to save.",
    });
    return;
  }

  try {
    const body = await readBody(req);
    const content = validateSiteContent(body.content);
    const result = await commitSiteContent(content);
    sendJson(res, 200, {
      configured: true,
      authenticated: true,
      ...result,
    });
  } catch (error) {
    const status = error?.statusCode || 400;
    sendJson(res, status, {
      configured: true,
      authenticated: true,
      published: false,
      message: error?.message || "Could not save those edits.",
    });
  }
}
