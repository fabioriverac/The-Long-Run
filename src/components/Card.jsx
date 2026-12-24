import { Link } from "react-router-dom";
import EditableText from "../edit/EditableText.jsx";
import PhotoSlot from "./PhotoSlot.jsx";
import "./Card.css";

/**
 * Shared presentational card behind RunCard, RecipeCard, and PostCard (the
 * compact grid layout every list page uses) and FeaturedPost (a larger
 * "featured" variant Home uses to spotlight the latest post).
 */
function Card({
  to,
  tag,
  tagPath,
  tagVariant = "meadow",
  title,
  titlePath,
  meta = [],
  excerpt,
  excerptPath,
  linkLabel,
  linkPath,
  featured = false,
  photo,
}) {
  const metaRow = meta.length > 0 && (
    <div className="card__meta">
      {meta.map((item, index) => (
        <span key={index}>{item}</span>
      ))}
    </div>
  );

  const photoBlock = photo ? (
    <PhotoSlot photo={photo} variant={featured ? "banner" : "card"} />
  ) : null;

  const titleNode = titlePath ? (
    <EditableText
      path={titlePath}
      as="h3"
      className={featured ? "card__title card__title--featured" : "card__title"}
      multiline
    />
  ) : (
    <h3 className={featured ? "card__title card__title--featured" : "card__title"}>{title}</h3>
  );

  const excerptNode = excerptPath ? (
    <EditableText
      path={excerptPath}
      as="p"
      className={featured ? "card__excerpt card__excerpt--featured" : "card__excerpt"}
      multiline
    />
  ) : excerpt ? (
    <p className={featured ? "card__excerpt card__excerpt--featured" : "card__excerpt"}>{excerpt}</p>
  ) : null;

  if (featured) {
    return (
      <article className="card card--featured">
        {photoBlock}
        <div className="card__body">
          {tagPath ? (
            <EditableText path={tagPath} as="span" className="eyebrow" />
          ) : (
            tag && <span className="eyebrow">{tag}</span>
          )}
          {titleNode}
          {excerptNode}
          <div className="card__footer">
            {metaRow}
            {to && (
              <Link to={to} className="link-more">
                {linkPath ? <EditableText path={linkPath} /> : linkLabel}
              </Link>
            )}
          </div>
        </div>
      </article>
    );
  }

  const content = (
    <>
      {photoBlock}
      <div className="card__body">
        {tagPath ? (
          <EditableText
            path={tagPath}
            as="span"
            className={`card__tag ${tagVariant === "sky" ? "card__tag--sky" : ""}`}
          />
        ) : (
          tag && (
            <span className={`card__tag ${tagVariant === "sky" ? "card__tag--sky" : ""}`}>{tag}</span>
          )
        )}
        {titleNode}
        {metaRow}
        {excerptNode}
      </div>
    </>
  );

  return to ? (
    <Link to={to} className="card">
      {content}
    </Link>
  ) : (
    <article className="card">{content}</article>
  );
}

export default Card;
