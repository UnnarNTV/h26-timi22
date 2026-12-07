import { useSearchParams } from "react-router";
import { RecipeCard } from "../components/RecipeCard";
import { useFetch } from "../hooks/useFetch";
import type { RecipesResponse } from "../types";

export function Recipes() {
  const { data, loading, error } = useFetch<RecipesResponse>(
    "https://dummyjson.com/recipes",
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("leit") ?? "";

  function handleSearch(value: string) {
    if (value === "") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ leit: value }, { replace: true });
    }
  }

  if (loading) return <p className="status">Sæki uppskriftir...</p>;
  if (error)
    return (
      <p className="status error">Ekki tókst að sækja uppskriftir: ({error})</p>
    );
  if (!data) return <p>Engar uppskriftir fundust</p>;
  const filtered = data.recipes.filter((recipe) =>
    recipe.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()),
  );
  return (
    <>
      <h1>Uppskriftir</h1>
      <br />
      <input
        id="search"
        className="search"
        type="search"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="t.d. pizza"
      />
      {filtered.length === 0 ? (
        <p>Engin uppskrift passar við leitina</p>
      ) : (
        <ul className="grid">
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </ul>
      )}
    </>
  );
}
