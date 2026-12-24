import Card from "./Card.jsx";
import { getRecipePhoto } from "../data/photosRepository.js";

function RecipeCard({ recipe, index }) {
  const { slug, category, time, title, excerpt } = recipe;
  const editable = Number.isInteger(index);

  return (
    <Card
      to={`/cooking/${slug}`}
      tag={category}
      tagPath={editable ? `recipes.${index}.category` : undefined}
      tagVariant="sky"
      title={title}
      titlePath={editable ? `recipes.${index}.title` : undefined}
      meta={[time]}
      excerpt={excerpt}
      excerptPath={editable ? `recipes.${index}.excerpt` : undefined}
      photo={getRecipePhoto(slug)}
    />
  );
}

export default RecipeCard;
