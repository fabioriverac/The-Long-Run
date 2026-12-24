async function readJson(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function fetchEditStatus() {
  try {
    const response = await fetch("/api/edit/status", { credentials: "same-origin" });
    const body = await readJson(response);
    if (!body) {
      return {
        configured: false,
        authenticated: false,
        githubReady: false,
        message: "Edit Mode needs the site's sign-in server. Open the live site or a preview that can run /api.",
      };
    }
    return body;
  } catch {
    return {
      configured: false,
      authenticated: false,
      githubReady: false,
      message: "Edit Mode could not reach the sign-in server.",
    };
  }
}

export async function loginEdit(passcode) {
  const response = await fetch("/api/edit/login", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passcode }),
  });
  const body = await readJson(response);
  return body || { configured: false, authenticated: false, message: "Sign-in failed." };
}

export async function saveSiteContent(content) {
  const response = await fetch("/api/edit/save", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  const body = await readJson(response);
  return {
    ok: response.ok,
    status: response.status,
    ...(body || { message: "Save failed." }),
  };
}
