import { useParams, useNavigate, Link } from "react-router-dom";
import { useStore } from "../store";
import store from "../store";
import Timer from "../components/Timer";

export default function RecipeView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { recipes } = useStore();

  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h2>Recipe Not Found</h2>
          <p>This recipe doesn't exist or has been deleted.</p>
          <Link to="/saved" className="btn btn-primary">
            View Saved Recipes
          </Link>
        </div>
      </div>
    );
  }

  const handleToggleFavorite = () => {
    store.toggleFavorite(recipe.id);
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this recipe?")) {
      store.deleteRecipe(recipe.id);
      navigate("/saved");
    }
  };

  const handleToggleComplete = () => {
    store.updateRecipe(recipe.id, { completed: !recipe.completed });
  };

  return (
    <div className="page-container recipe-view-page">
      <div className="recipe-header">
        <div className="recipe-title-row">
          <h1 className="recipe-title">{recipe.name}</h1>
          <button
            onClick={handleToggleFavorite}
            className={`btn-icon ${recipe.favorite ? "favorite-active" : ""}`}
            title={recipe.favorite ? "Remove from favorites" : "Add to favorites"}
          >
            {recipe.favorite ? "★" : "☆"}
          </button>
        </div>

        <div className="recipe-meta">
          <span className="recipe-meta-item">
            {recipe.waxType.charAt(0).toUpperCase() + recipe.waxType.slice(1)} Wax
          </span>
          <span className="recipe-meta-item">
            {recipe.containerSize} {recipe.units === "metric" ? "ml" : "oz"}
          </span>
          <span className="recipe-meta-item">{recipe.quantity} candle(s)</span>
          <span className="recipe-meta-item">{recipe.scentName}</span>
        </div>

        {recipe.vibe && (
          <div className="recipe-vibe">
            <span className="vibe-label">Vibe:</span>
            <span className="vibe-value">{recipe.vibe}</span>
          </div>
        )}
      </div>

      {/* Ingredients */}
      <section className="recipe-section">
        <h2 className="section-title">Ingredients</h2>
        <div className="ingredients-list">
          <div className="ingredient-item">
            <span className="ingredient-name">
              {recipe.waxType.charAt(0).toUpperCase() + recipe.waxType.slice(1)} Wax
            </span>
            <span className="ingredient-amount">
              {recipe.waxAmount} {recipe.units === "metric" ? "g" : "oz"}
            </span>
          </div>
          <div className="ingredient-item">
            <span className="ingredient-name">
              Fragrance Oil ({recipe.scentName})
            </span>
            <span className="ingredient-amount">
              {recipe.scentAmount} {recipe.units === "metric" ? "g" : "oz"}
            </span>
          </div>
          <div className="ingredient-item">
            <span className="ingredient-name">Wick Size</span>
            <span className="ingredient-amount">{recipe.wickSize}</span>
          </div>
        </div>

        <div className="temperature-info">
          <div className="temp-item">
            <span className="temp-label">Melt Temperature:</span>
            <span className="temp-value">{recipe.meltTemp}°F</span>
          </div>
          <div className="temp-item">
            <span className="temp-label">Pour Temperature:</span>
            <span className="temp-value">{recipe.pourTemp}°F</span>
          </div>
          <div className="temp-item">
            <span className="temp-label">Scent Load:</span>
            <span className="temp-value">{recipe.scentLoad}%</span>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="recipe-section">
        <h2 className="section-title">Instructions</h2>
        <div className="steps-list">
          {recipe.steps.map((step) => (
            <div key={step.order} className="step-item">
              <div className="step-number">{step.order}</div>
              <div className="step-content">
                <p className="step-instruction">{step.instruction}</p>
                {step.duration && (
                  <div className="step-meta">
                    <span className="step-duration">
                      ⏱️ {step.duration} min
                    </span>
                    {step.temperature && (
                      <span className="step-temp">🌡️ {step.temperature}°F</span>
                    )}
                  </div>
                )}
                {step.duration && (
                  <Timer
                    duration={step.duration}
                    label={`Step ${step.order}`}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Notes */}
      {recipe.notes && (
        <section className="recipe-section">
          <h2 className="section-title">Notes</h2>
          <p className="recipe-notes">{recipe.notes}</p>
        </section>
      )}

      {/* Actions */}
      <section className="recipe-actions">
        <button
          onClick={handleToggleComplete}
          className={`btn ${recipe.completed ? "btn-success" : "btn-secondary"}`}
        >
          {recipe.completed ? "✓ Completed" : "Mark as Complete"}
        </button>
        <Link to="/troubleshoot" className="btn btn-secondary">
          Troubleshoot Issues
        </Link>
        <button onClick={handleDelete} className="btn btn-danger">
          Delete Recipe
        </button>
      </section>

      {/* Footer Info */}
      <div className="recipe-footer">
        <p className="recipe-footer-text">
          Created: {new Date(recipe.createdAt).toLocaleDateString()}
        </p>
        {recipe.updatedAt !== recipe.createdAt && (
          <p className="recipe-footer-text">
            Last updated: {new Date(recipe.updatedAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}
