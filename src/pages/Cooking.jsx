import RecipeCard from "../components/RecipeCard.jsx";
import PhotoSlot from "../components/PhotoSlot.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { getAllRecipes } from "../data/recipesRepository.js";
import { getPhoto } from "../data/photosRepository.js";

function Cooking() {
  useDocumentTitle("Cooking");
  const recipes = getAllRecipes();
  return (
    <>
      <section className="page-header container">
        <span className="eyebrow">Cooking</span>
        <h1>Food worth making again</h1>
        <p className="page-header__lede">
          Weeknight staples, meal-prep workhorses that survive a heavy
          training week, and dishes discovered along the way — restaurants,
          other people's kitchens, and the occasional happy accident.
        </p>
      </section>

      <section className="container page-banner">
        <PhotoSlot photo={getPhoto("cooking")} variant="banner" />
      </section>

      <section className="section container">
        <h2 className="sr-only">All recipes</h2>
        <div className="card-grid">
          {recipes.map((recipe) => (
            <RecipeCard recipe={recipe} key={recipe.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Cooking;
