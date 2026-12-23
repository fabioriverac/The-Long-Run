import Card from "./Card.jsx";
import { getRecipePhoto } from "../data/photosRepository.js";

function RecipeCard({ recipe }) {
  const { slug, title, category, time, excerpt } = recipe;

  return (
    <Card
      to={`/cooking/${slug}`}
      tag={category}
      tagVariant="sky"
      title={title}
      meta={[time]}
      excerpt={excerpt}
      photo={getRecipePhoto(slug)}
    />
  );
}

export default RecipeCard;
