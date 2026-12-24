const DRAFT_KEY = "tlr-edit-draft";
const LOCAL_PUBLISH_KEY = "tlr-edit-published";
const EDIT_FLAG_KEY = "tlr-edit-mode";

function readJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function readDraft() {
  return readJson(DRAFT_KEY);
}

export function writeDraft(content) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(content));
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}

export function readLocalPublished() {
  return readJson(LOCAL_PUBLISH_KEY);
}

export function writeLocalPublished(content) {
  localStorage.setItem(LOCAL_PUBLISH_KEY, JSON.stringify(content));
}

export function isEditModeEnabled() {
  return sessionStorage.getItem(EDIT_FLAG_KEY) === "1";
}

export function setEditModeEnabled(enabled) {
  if (enabled) sessionStorage.setItem(EDIT_FLAG_KEY, "1");
  else sessionStorage.removeItem(EDIT_FLAG_KEY);
}
