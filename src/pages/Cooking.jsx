import RecipeCard from "../components/RecipeCard.jsx";
import PhotoSlot from "../components/PhotoSlot.jsx";
import EditableText from "../edit/EditableText.jsx";
import { useSiteContent } from "../edit/siteContentContext.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { getPhoto } from "../data/photosRepository.js";

function Cooking() {
  useDocumentTitle("Cooking");
  const { content } = useSiteContent();
  return (
    <>
      <section className="page-header container">
        <EditableText path="cooking.eyebrow" as="span" className="eyebrow" />
        <EditableText path="cooking.title" as="h1" multiline />
        <EditableText path="cooking.lede" as="p" className="page-header__lede" multiline />
      </section>

      <section className="container page-banner">
        <PhotoSlot photo={getPhoto("cooking")} variant="banner" />
      </section>

      <section className="section container">
        <h2 className="sr-only">All recipes</h2>
        <div className="card-grid">
          {content.recipes.map((recipe, index) => (
            <RecipeCard recipe={recipe} index={index} key={recipe.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Cooking;
