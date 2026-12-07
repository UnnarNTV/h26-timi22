import { Link, useParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import type { Recipe } from "../types";

export function RecipesDetail() {
  const { id } = useParams();
  const {
    data: recipe,
    loading,
    error,
  } = useFetch<Recipe>(`https://dummyjson.com/recipes/${id}`);

  if (loading) return <p className="status">Sæki uppskrift...</p>;
  if (error || !recipe) {
    return (
      <>
        <h1>Uppskrift fannst ekki</h1>
        <p>Engin uppskrift er til með nþetta númer: {id}</p>
        <Link to="/">Aftur á allar uppskriftir</Link>
      </>
    );
  }

  return (
    <>
      <h1>{recipe.name}</h1>
      <p className="meta">
        {recipe.cuisine} - {recipe.difficulty} -{" "}
        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min -{" "}
        {recipe.servings}
      </p>
      <div className="detail">
        <img src={recipe.image} alt={recipe.name} />
        <div>
          <h2>Hráefni</h2>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </div>
        <h2>Leiðbeiningar</h2>
        <ol>
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>
    </>
  );
}
