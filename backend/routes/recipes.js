const express = require("express");
const router = express.Router();
const Recipe = require("../models/Recipe");
const axios = require("axios");

// GET all recipes
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add recipe
router.post("/add", async (req, res) => {
  const { name, image, ingredients, steps, mood } = req.body;
  const recipe = new Recipe({ name, image, ingredients, steps, mood });
  try {
    const savedRecipe = await recipe.save();
    res.json(savedRecipe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST AI-generated recipes
router.post("/ai", async (req, res) => {
  const { mood, ingredient } = req.body;
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4",
        messages: [
          { role: "system", content: "You are a royal chef AI assistant." },
          { role: "user", content: `Suggest 5 luxurious, royal-style recipes for mood ${mood} using ingredient ${ingredient}.` }
        ]
      },
      { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
    );

    const aiText = response.data.choices[0].message.content;
    const recipes = aiText.split("\n").filter(r => r).map((r, i) => ({
      name: r,
      image: "https://via.placeholder.com/150",
      ingredients: [],
      steps: [],
      mood
    }));

    res.json(recipes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "AI API error" });
  }
});

// GET single recipe by ID
router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    res.json(recipe);
  } catch (err) {
    res.status(404).json({ message: "Recipe not found" });
  }
});

module.exports = router;