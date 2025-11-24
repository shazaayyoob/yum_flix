import axios from "axios";

const BASE_URL = "http://localhost:5000/api/recipes";

export const getAllRecipes = () => axios.get(BASE_URL);
export const addRecipe = (data) => axios.post(`${BASE_URL}/add`, data);
export const getAIRecipes = (mood, ingredient) =>
  axios.post(`${BASE_URL}/ai`, { mood, ingredient });