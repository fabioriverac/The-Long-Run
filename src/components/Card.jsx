import { Link } from "react-router-dom";
import PhotoSlot from "./PhotoSlot.jsx";
import "./Card.css";

/**
 * Shared presentational card behind RunCard, RecipeCard, and PostCard (the
 * compact grid layout every list page uses) and FeaturedPost (a larger
 * "featured" variant Home uses to spotlight the latest post).
 *
 * @param {string} [to] - detail-page path; makes the whole card a link.
 * @param {string} [tag]
 * @param {"meadow"|"sky"} [tagVariant]
 * @param {string} title
 * @param {Array<import("react").ReactNode>} [meta]
 * @param {string} [excerpt]
 * @param {string} [linkLabel]
 * @param {boolean} [featured]
 * @param {{src: string, alt?: string, label?: string}} [photo]
 */
function Card({
  to,
  tag,
  tagVariant = "meadow",
  title,
  meta = [],
  excerpt,
  linkLabel,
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

  if (featured) {
    return (
      <article className="card card--featured">
        {photoBlock}
        <div className="card__body">
          {tag && <span className="eyebrow">{tag}</span>}
          <h3 className="card__title card__title--featured">{title}</h3>
          {excerpt && <p className="card__excerpt card__excerpt--featured">{excerpt}</p>}
          <div className="card__footer">
            {metaRow}
            {to && (
              <Link to={to} className="link-more">
                {linkLabel}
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
        {tag && (
          <span className={`card__tag ${tagVariant === "sky" ? "card__tag--sky" : ""}`}>{tag}</span>
        )}
        <h3 className="card__title">{title}</h3>
        {metaRow}
        {excerpt && <p className="card__excerpt">{excerpt}</p>}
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
