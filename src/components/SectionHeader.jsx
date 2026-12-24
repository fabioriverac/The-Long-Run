import { Link } from "react-router-dom";
import EditableText from "../edit/EditableText.jsx";

/**
 * Reusable "eyebrow + title" heading used above content sections,
 * with an optional "see more" link on the right.
 */
function SectionHeader({ eyebrow, title, eyebrowPath, titlePath, linkTo, linkLabel, linkPath }) {
  return (
    <div className="section-head">
      <div>
        {eyebrowPath ? (
          <EditableText path={eyebrowPath} as="span" className="eyebrow" />
        ) : (
          <span className="eyebrow">{eyebrow}</span>
        )}
        {titlePath ? <EditableText path={titlePath} as="h2" /> : <h2>{title}</h2>}
      </div>
      {linkTo && (
        <Link to={linkTo} className="link-more">
          {linkPath ? <EditableText path={linkPath} /> : linkLabel}
        </Link>
      )}
    </div>
  );
}

export default SectionHeader;
