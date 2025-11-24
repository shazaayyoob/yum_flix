import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipe/${recipe._id}`} style={{ textDecoration: "none" }}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{
          background: "#FFF5EE",
          borderRadius: "15px",
          padding: "15px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.15)"
        }}
      >
        <img
          src={recipe.image}
          alt={recipe.name}
          style={{ width: "100%", borderRadius: "12px" }}
        />
        <h3 style={{ color: "#FFA07A", marginTop: "10px" }}>
          {recipe.name}
        </h3>
      </motion.div>
    </Link>
  );
}