import Card from "./Card.jsx";
import { formatDate } from "../utils/formatDate.js";
import { getPostPhoto } from "../data/photosRepository.js";

function PostCard({ post, index }) {
  const { slug, category, date, readTime, title, excerpt } = post;
  const editable = Number.isInteger(index);

  return (
    <Card
      to={`/blog/${slug}`}
      tag={category}
      tagPath={editable ? `posts.${index}.category` : undefined}
      title={title}
      titlePath={editable ? `posts.${index}.title` : undefined}
      meta={[formatDate(date, { month: "short", day: "numeric", year: "numeric" }), readTime]}
      excerpt={excerpt}
      excerptPath={editable ? `posts.${index}.excerpt` : undefined}
      photo={getPostPhoto(slug)}
    />
  );
}

export default PostCard;
