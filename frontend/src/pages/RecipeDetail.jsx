import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/recipes/${id}`).then(res => {
      setRecipe(res.data);
    });
  }, [id]);

  if (!recipe) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{recipe.name}</h2>
      <img src={recipe.image} style={{ width: "400px", borderRadius: "20px" }} />

      <h3 style={{ color: "#FFA07A" }}>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((i, idx) => <li key={idx}>{i}</li>)}
      </ul>

      <h3 style={{ color: "#FFA07A" }}>Steps</h3>
      <ol>
        {recipe.steps.map((s, idx) => <li key={idx}>{s}</li>)}
      </ol>
    </div>
  );
}