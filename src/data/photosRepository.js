import photos from "./photos.js";

const FALLBACK = { src: "", alt: "", label: "Photo", objectPosition: "" };

function normalize(photo, fallbackLabel) {
  if (!photo) {
    return { ...FALLBACK, label: fallbackLabel };
  }
  return {
    src: photo.src?.trim() || "",
    alt: photo.alt || "",
    label: photo.label || fallbackLabel,
    caption: photo.caption || "",
    objectPosition: photo.objectPosition || "",
  };
}

/** Page-level slot: homeHero, running, cooking, blog, about. */
export function getPhoto(slot) {
  return normalize(photos[slot], slot);
}

export function getRecipePhoto(slug) {
  return normalize(photos.recipes?.[slug], slug);
}

export function getPostPhoto(slug) {
  return normalize(photos.posts?.[slug], slug);
}

export function hasPhoto(photo) {
  return Boolean(photo?.src);
}
