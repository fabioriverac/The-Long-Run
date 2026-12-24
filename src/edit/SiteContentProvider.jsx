import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  cloneContent,
  countContentChanges,
  getPublishedContent,
  setPath,
} from "../data/siteContent.js";
import { fetchEditStatus, saveSiteContent } from "./api.js";
import {
  clearDraft,
  isEditModeEnabled,
  readDraft,
  readLocalPublished,
  setEditModeEnabled,
  writeDraft,
  writeLocalPublished,
} from "./draft.js";
import { SiteContentContext } from "./siteContentContext.js";

function startingContent() {
  return readLocalPublished() || getPublishedContent();
}

export function SiteContentProvider({ children }) {
  const published = useMemo(() => startingContent(), []);
  const [content, setContent] = useState(() => (isEditModeEnabled() && readDraft()) || published);
  const [editMode, setEditMode] = useState(() => isEditModeEnabled());
  const [activePath, setActivePath] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [auth, setAuth] = useState({ configured: false, authenticated: false, githubReady: false });
  const location = useLocation();
  const navigate = useNavigate();

  const unsavedCount = countContentChanges(published, content);

  useEffect(() => {
    fetchEditStatus().then(setAuth);
  }, [location.pathname]);

  useEffect(() => {
    if (!editMode) return undefined;
    writeDraft(content);
    return undefined;
  }, [content, editMode]);

  useEffect(() => {
    if (!editMode) return undefined;

    function blockPublicLinks(event) {
      const link = event.target.closest?.("a");
      if (!link) return;
      if (link.closest(".edit-bar") || link.closest(".navbar") || link.closest(".edit-signin")) return;
      event.preventDefault();
    }

    document.addEventListener("click", blockPublicLinks, true);
    document.body.classList.add("is-editing");
    return () => {
      document.removeEventListener("click", blockPublicLinks, true);
      document.body.classList.remove("is-editing");
    };
  }, [editMode]);

  const enterEditMode = useCallback(() => {
    setEditModeEnabled(true);
    setEditMode(true);
    const draft = readDraft();
    if (draft) setContent(draft);
  }, []);

  const exitEditMode = useCallback(() => {
    setEditModeEnabled(false);
    setEditMode(false);
    setActivePath("");
    setContent(cloneContent(readLocalPublished() || getPublishedContent()));
    navigate("/");
  }, [navigate]);

  const updateField = useCallback((path, value) => {
    setContent((current) => setPath(current, path, value));
  }, []);

  const discardChanges = useCallback(() => {
    clearDraft();
    setContent(cloneContent(published));
    setActivePath("");
    setStatusMessage("Draft discarded.");
  }, [published]);

  const saveChanges = useCallback(async () => {
    setSaving(true);
    setStatusMessage("");
    const result = await saveSiteContent(content);
    setSaving(false);
    if (result.published) {
      writeLocalPublished(content);
      clearDraft();
      setStatusMessage(result.message || "Saved — your live site will update in ~30 seconds.");
      return result;
    }
    writeDraft(content);
    setStatusMessage(
      result.message ||
        "Edits are saved on this phone as a draft. Add GITHUB_TOKEN in Vercel to publish saves.",
    );
    return result;
  }, [content]);

  const value = {
    content,
    published,
    editMode,
    activePath,
    setActivePath,
    unsavedCount,
    statusMessage,
    saving,
    auth,
    setAuth,
    enterEditMode,
    exitEditMode,
    updateField,
    discardChanges,
    saveChanges,
  };

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}
