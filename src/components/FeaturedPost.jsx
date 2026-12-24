import Card from "./Card.jsx";
import { formatDate } from "../utils/formatDate.js";
import { getPostPhoto } from "../data/photosRepository.js";

/**
 * Larger single-post preview used on the homepage to spotlight
 * the latest blog entry.
 */
function FeaturedPost({ post, index = 0 }) {
  const { slug, category, date, readTime, title, excerpt } = post;

  return (
    <Card
      featured
      to={`/blog/${slug}`}
      linkLabel="Read the post"
      tag={category}
      tagPath={`posts.${index}.category`}
      title={title}
      titlePath={`posts.${index}.title`}
      excerpt={excerpt}
      excerptPath={`posts.${index}.excerpt`}
      photo={getPostPhoto(slug)}
      meta={[`${formatDate(date, { month: "long", day: "numeric", year: "numeric" })} · ${readTime}`]}
    />
  );
}

export default FeaturedPost;
