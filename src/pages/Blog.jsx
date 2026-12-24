import PostCard from "../components/PostCard.jsx";
import PhotoSlot from "../components/PhotoSlot.jsx";
import EditableText from "../edit/EditableText.jsx";
import { useSiteContent } from "../edit/siteContentContext.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { getPhoto } from "../data/photosRepository.js";

function Blog() {
  useDocumentTitle("Blog");
  const { content } = useSiteContent();
  return (
    <>
      <section className="page-header container">
        <EditableText path="blog.eyebrow" as="span" className="eyebrow" />
        <EditableText path="blog.title" as="h1" multiline />
        <EditableText path="blog.lede" as="p" className="page-header__lede" multiline />
      </section>

      <section className="container page-banner">
        <PhotoSlot photo={getPhoto("blog")} variant="banner" />
      </section>

      <section className="section container">
        <h2 className="sr-only">All posts</h2>
        <div className="card-grid">
          {content.posts.map((post, index) => (
            <PostCard post={post} index={index} key={post.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Blog;
