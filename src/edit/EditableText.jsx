import { getPath } from "../data/siteContent.js";
import { useSiteContent } from "./siteContentContext.js";

function EditableText({
  path,
  as: Tag = "span",
  className = "",
  multiline = false,
}) {
  const { content, editMode, activePath, setActivePath, updateField } = useSiteContent();
  const value = getPath(content, path) ?? "";

  if (!editMode) {
    return <Tag className={className}>{value}</Tag>;
  }

  if (activePath === path) {
    const Field = multiline || String(value).length > 80 ? "textarea" : "input";
    return (
      <Field
        className={`edit-field ${className}`.trim()}
        value={value}
        rows={Field === "textarea" ? Math.min(10, Math.max(3, Math.ceil(String(value).length / 42))) : undefined}
        autoFocus
        onChange={(event) => updateField(path, event.target.value)}
        onBlur={() => setActivePath("")}
      />
    );
  }

  return (
    <Tag
      className={`edit-target ${className}`.trim()}
      role="button"
      tabIndex={0}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setActivePath(path);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setActivePath(path);
        }
      }}
    >
      {value}
    </Tag>
  );
}

export default EditableText;
