import { Link } from "react-router-dom";
import { useStore } from "../store";

export default function Home() {
  const { recipes } = useStore();

  const recentRecipes = recipes
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 3);

  return (
    <div className="page-container home-page">
      <section className="hero">
        <h1 className="hero-title">Perfect Candles, Every Time</h1>
        <p className="hero-subtitle">
          AI-powered recipe calculator for candle makers. Get precise measurements,
          troubleshoot problems, and save your favorite recipes.
        </p>
        <div className="hero-actions">
          <Link to="/wizard" className="btn btn-primary btn-lg">
            Create New Recipe
          </Link>
          <Link to="/troubleshoot" className="btn btn-secondary btn-lg">
            Troubleshoot a Problem
          </Link>
        </div>
      </section>

      {recentRecipes.length > 0 && (
        <section className="recent-recipes">
          <h2 className="section-title">Recent Recipes</h2>
          <div className="recipe-grid">
            {recentRecipes.map((recipe) => (
              <Link
                key={recipe.id}
                to={`/recipe/${recipe.id}`}
                className="recipe-preview-card"
              >
                <h3 className="recipe-preview-title">{recipe.name}</h3>
                <div className="recipe-preview-details">
                  <span className="recipe-detail">
                    {recipe.waxType.charAt(0).toUpperCase() + recipe.waxType.slice(1)}
                  </span>
                  <span className="recipe-detail">{recipe.scentName}</span>
                  <span className="recipe-detail">
                    {recipe.containerSize} {recipe.units === "metric" ? "ml" : "oz"}
                  </span>
                </div>
                {recipe.favorite && <span className="favorite-badge">★</span>}
              </Link>
            ))}
          </div>
          <Link to="/saved" className="btn btn-text">
            View All Recipes →
          </Link>
        </section>
      )}

      <section className="features">
        <h2 className="section-title">How It Works</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3 className="feature-title">1. Input Materials</h3>
            <p className="feature-description">
              Select your wax type, container size, scent, and quantity.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3 className="feature-title">2. AI Generates Recipe</h3>
            <p className="feature-description">
              Get precise measurements, temperatures, and step-by-step instructions.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💾</div>
            <h3 className="feature-title">3. Save & Reuse</h3>
            <p className="feature-description">
              Store your recipes locally for future batches. No account needed.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3 className="feature-title">4. Troubleshoot Issues</h3>
            <p className="feature-description">
              Upload photos of defects and get AI-powered diagnosis and solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2 className="cta-title">Ready to Make Better Candles?</h2>
        <p className="cta-text">
          Join makers who've eliminated guesswork and waste with precise AI-generated
          recipes.
        </p>
        <Link to="/wizard" className="btn btn-primary btn-lg">
          Get Started Free
        </Link>
      </section>
    </div>
  );
}
