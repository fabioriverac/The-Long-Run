import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { fetchEditStatus, loginEdit } from "./api.js";
import { useSiteContent } from "./siteContentContext.js";

function EditSignIn() {
  const { enterEditMode, setAuth } = useSiteContent();
  const navigate = useNavigate();
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);
  useDocumentTitle("Edit");

  useEffect(() => {
    let cancelled = false;
    fetchEditStatus().then((status) => {
      if (cancelled) return;
      setAuth(status);
      setChecking(false);
      if (status.authenticated) {
        enterEditMode();
        navigate("/", { replace: true });
      } else if (!status.configured) {
        setError(status.message);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [enterEditMode, navigate, setAuth]);

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await loginEdit(passcode);
    setBusy(false);
    setAuth(result);
    if (!result.authenticated) {
      setError(result.message || "That passcode didn't match.");
      return;
    }
    enterEditMode();
    navigate("/", { replace: true });
  }

  return (
    <section className="page-header container edit-signin">
      <span className="eyebrow">Private</span>
      <h1>Edit Mode</h1>
      <p className="page-header__lede">
        Sign in with the same passcode as Gym. Then tap any outlined text on the
        site and rewrite it from your phone.
      </p>
      {checking ? <p>Checking sign-in…</p> : null}
      <form className="edit-signin__form" onSubmit={onSubmit}>
        <label className="edit-signin__label">
          Passcode
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            value={passcode}
            onChange={(event) => setPasscode(event.target.value)}
          />
        </label>
        {error ? <p className="edit-signin__error">{error}</p> : null}
        <button type="submit" className="btn btn-primary" disabled={busy || !passcode || checking}>
          {busy ? "Signing in…" : "Open Edit Mode"}
        </button>
      </form>
    </section>
  );
}

export default EditSignIn;
