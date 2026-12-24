import { Link, Navigate, useParams } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot.jsx";
import EditableText from "../edit/EditableText.jsx";
import { useSiteContent } from "../edit/siteContentContext.js";
import { getPostPhoto } from "../data/photosRepository.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { formatDate } from "../utils/formatDate.js";
import "./Detail.css";

function PostDetail() {
  const { slug } = useParams();
  const { content } = useSiteContent();
  const index = content.posts.findIndex((post) => post.slug === slug);
  const post = index >= 0 ? content.posts[index] : null;

  useDocumentTitle(post?.title);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const { date, readTime } = post;

  return (
    <>
      <section className="page-header container">
        <EditableText path={`posts.${index}.category`} as="span" className="eyebrow" />
        <EditableText path={`posts.${index}.title`} as="h1" multiline />
        <EditableText path={`posts.${index}.excerpt`} as="p" className="page-header__lede" multiline />
      </section>

      <section className="section container detail__body">
        <div className="detail__photo">
          <PhotoSlot photo={getPostPhoto(slug)} variant="banner" />
        </div>
        <p className="detail__meta">
          <span>{formatDate(date, { month: "long", day: "numeric", year: "numeric" })}</span>
          <span>{readTime}</span>
        </p>
        {post.body.map((_, paragraphIndex) => (
          <EditableText path={`posts.${index}.body.${paragraphIndex}`} as="p" multiline key={paragraphIndex} />
        ))}
        <Link to="/blog" className="link-more detail__back">
          ← All posts
        </Link>
      </section>
    </>
  );
}

export default PostDetail;
