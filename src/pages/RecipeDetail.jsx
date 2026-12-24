import { Link, Navigate, useParams } from "react-router-dom";
import PhotoSlot from "../components/PhotoSlot.jsx";
import EditableText from "../edit/EditableText.jsx";
import { useSiteContent } from "../edit/siteContentContext.js";
import { getRecipePhoto } from "../data/photosRepository.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import "./Detail.css";

function RecipeDetail() {
  const { slug } = useParams();
  const { content } = useSiteContent();
  const index = content.recipes.findIndex((recipe) => recipe.slug === slug);
  const recipe = index >= 0 ? content.recipes[index] : null;

  useDocumentTitle(recipe?.title);

  if (!recipe) {
    return <Navigate to="/cooking" replace />;
  }

  const { time } = recipe;

  return (
    <>
      <section className="page-header container">
        <EditableText path={`recipes.${index}.category`} as="span" className="eyebrow" />
        <EditableText path={`recipes.${index}.title`} as="h1" multiline />
        <EditableText path={`recipes.${index}.excerpt`} as="p" className="page-header__lede" multiline />
      </section>

      <section className="section container detail__body">
        <div className="detail__photo">
          <PhotoSlot photo={getRecipePhoto(slug)} variant="banner" />
        </div>
        <p className="detail__meta">
          <span>{time}</span>
        </p>
        {recipe.body.map((_, paragraphIndex) => (
          <EditableText path={`recipes.${index}.body.${paragraphIndex}`} as="p" multiline key={paragraphIndex} />
        ))}
        <Link to="/cooking" className="link-more detail__back">
          ← All recipes
        </Link>
      </section>
    </>
  );
}

export default RecipeDetail;
