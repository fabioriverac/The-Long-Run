import { NavLink } from "react-router-dom";
import { useSiteContent } from "./siteContentContext.js";

const pages = [
  { to: "/", label: "Home" },
  { to: "/running", label: "Running" },
  { to: "/cooking", label: "Cooking" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
];

function EditBar() {
  const { editMode, unsavedCount, statusMessage, saving, saveChanges, discardChanges, exitEditMode } =
    useSiteContent();

  if (!editMode) return null;

  return (
    <div className="edit-bar" role="region" aria-label="Edit Mode">
      <p className="edit-bar__hint">Tap any outlined text to edit</p>
      <nav className="edit-bar__pages" aria-label="Edit pages">
        {pages.map((page) => (
          <NavLink
            key={page.to}
            to={page.to}
            end={page.to === "/"}
            className={({ isActive }) => `edit-bar__page ${isActive ? "edit-bar__page--active" : ""}`}
          >
            {page.label}
          </NavLink>
        ))}
      </nav>
      <p className="edit-bar__count">
        {unsavedCount === 0 ? "No unsaved changes" : `${unsavedCount} unsaved ${unsavedCount === 1 ? "change" : "changes"}`}
      </p>
      {statusMessage ? <p className="edit-bar__status">{statusMessage}</p> : null}
      <div className="edit-bar__actions">
        <button type="button" className="btn btn-primary" onClick={saveChanges} disabled={saving}>
          {saving ? "Saving…" : "Save"}
        </button>
        <button type="button" className="btn btn-outline" onClick={discardChanges} disabled={saving || unsavedCount === 0}>
          Discard
        </button>
        <button type="button" className="btn btn-outline" onClick={exitEditMode}>
          Exit Edit Mode
        </button>
      </div>
    </div>
  );
}

export default EditBar;
