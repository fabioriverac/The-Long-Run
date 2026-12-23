import { hasPhoto } from "../data/photosRepository.js";
import "./PhotoSlot.css";

/**
 * Renders a configured photo, or a bright empty slot when `src` is blank.
 * Pages pass a photo object from photosRepository — they never hardcode
 * image paths.
 */
function PhotoSlot({ photo, variant = "card", className = "" }) {
  const filled = hasPhoto(photo);
  const label = photo?.label || "Photo";
  const classes = [
    "photo-slot",
    `photo-slot--${variant}`,
    filled ? "photo-slot--filled" : "photo-slot--empty",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (filled) {
    return (
      <figure className={classes}>
        <img
          src={photo.src}
          alt={photo.alt || label}
          style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
        />
        {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
      </figure>
    );
  }

  return (
    <div className={classes} role="img" aria-label={`${label} photo slot`}>
      <span className="photo-slot__label">{label}</span>
      <span className="photo-slot__hint">Photo coming soon</span>
    </div>
  );
}

export default PhotoSlot;
