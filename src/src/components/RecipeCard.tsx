import { Link } from "react-router-dom";
import { CandleRecipe } from "../types";
import store from "../store";

interface RecipeCardProps {
  recipe: CandleRecipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation
    e.stopPropagation();
    store.toggleFavorite(recipe.id);
  };

  return (
    <Link to={`/recipe/${recipe.id}`} className="recipe-card">
      <div className="recipe-card-header">
        <h3 className="recipe-card-title">{recipe.name}</h3>
        <button
          onClick={handleToggleFavorite}
          className={`btn-icon-sm ${recipe.favorite ? "favorite-active" : ""}`}
          title={recipe.favorite ? "Remove from favorites" : "Add to favorites"}
        >
          {recipe.favorite ? "★" : "☆"}
        </button>
      </div>

      <div className="recipe-card-body">
        <div className="recipe-card-details">
          <div className="recipe-detail">
            <span className="detail-icon">🕯️</span>
            <span className="detail-text">
              {recipe.waxType.charAt(0).toUpperCase() + recipe.waxType.slice(1)}
            </span>
          </div>
          <div className="recipe-detail">
            <span className="detail-icon">📦</span>
            <span className="detail-text">
              {recipe.containerSize} {recipe.units === "metric" ? "ml" : "oz"}
            </span>
          </div>
          <div className="recipe-detail">
            <span className="detail-icon">🌸</span>
            <span className="detail-text">{recipe.scentName}</span>
          </div>
          <div className="recipe-detail">
            <span className="detail-icon">🔢</span>
            <span className="detail-text">{recipe.quantity}x</span>
          </div>
        </div>

        {recipe.vibe && (
          <div className="recipe-vibe-tag">
            <span className="vibe-icon">✨</span>
            <span className="vibe-text">{recipe.vibe}</span>
          </div>
        )}
      </div>

      <div className="recipe-card-footer">
        <div className="recipe-badges">
          {recipe.completed && (
            <span className="badge badge-success">✓ Completed</span>
          )}
          {recipe.favorite && <span className="badge badge-favorite">★</span>}
        </div>
        <span className="recipe-date">
          {new Date(recipe.createdAt).toLocaleDateString()}
        </span>
      </div>
    </Link>
  );
}
