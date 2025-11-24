const mongoose = require("mongoose");

const RecipeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String },
  ingredients: { type: [String] },
  steps: { type: [String] },
  mood: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Recipe", RecipeSchema);