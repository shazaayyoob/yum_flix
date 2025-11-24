import React, { useState } from "react";
import { getAIRecipes } from "../api/api";
import RecipeCard from "../components/RecipeCard";

export default function Home() {
  const [mood, setMood] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);

  const searchAI = async () => {
    const res = await getAIRecipes(mood, ingredient);
    setRecipes(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Find Recipes Matching Your Mood 🍽</h2>

      <div style={{ textAlign: "center" }}>
        <input placeholder="Mood" value={mood} onChange={(e)=>setMood(e.target.value)} />
        <input placeholder="Ingredient" value={ingredient} onChange={(e)=>setIngredient(e.target.value)} />
        <button onClick={searchAI}>Search</button>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>
        {recipes.map((rec, i) => <RecipeCard key={i} recipe={rec} />)}
      </div>
    </div>
  );
}