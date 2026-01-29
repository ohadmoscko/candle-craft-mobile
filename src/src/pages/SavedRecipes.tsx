import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store";
import store from "../store";

type SortOption = "recent" | "oldest" | "name" | "wax";
type FilterOption = "all" | "favorites" | "completed" | "incomplete";

export default function SavedRecipes() {
  const { recipes } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter recipes
  let filteredRecipes = recipes.filter((recipe) => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        recipe.name.toLowerCase().includes(query) ||
        recipe.scentName.toLowerCase().includes(query) ||
        recipe.waxType.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filterBy === "favorites") return recipe.favorite;
    if (filterBy === "completed") return recipe.completed;
    if (filterBy === "incomplete") return !recipe.completed;

    return true;
  });

  // Sort recipes
  filteredRecipes = filteredRecipes.sort((a, b) => {
    switch (sortBy) {
      case "recent":
        return b.createdAt - a.createdAt;
      case "oldest":
        return a.createdAt - b.createdAt;
      case "name":
        return a.name.localeCompare(b.name);
      case "wax":
        return a.waxType.localeCompare(b.waxType);
      default:
        return 0;
    }
  });

  const handleExport = () => {
    store.exportRecipes();
  };

  const handleClearAll = () => {
    store.clearAllRecipes();
  };

  return (
    <div className="page-container saved-recipes-page">
      <div className="page-header">
        <h1 className="page-title">Saved Recipes</h1>
        <p className="page-subtitle">
          {recipes.length} recipe{recipes.length !== 1 ? "s" : ""} saved locally
        </p>
      </div>

      {recipes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h2 className="empty-title">No Recipes Yet</h2>
          <p className="empty-text">
            Create your first candle recipe to get started!
          </p>
          <Link to="/wizard" className="btn btn-primary">
            Create Recipe
          </Link>
        </div>
      ) : (
        <>
          {/* Controls */}
          <div className="recipes-controls">
            <div className="control-group">
              <input
                type="text"
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="control-group">
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value as FilterOption)}
                className="control-select"
              >
                <option value="all">All Recipes</option>
                <option value="favorites">Favorites Only</option>
                <option value="completed">Completed</option>
                <option value="incomplete">Not Completed</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="control-select"
              >
                <option value="recent">Most Recent</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name (A-Z)</option>
                <option value="wax">Wax Type</option>
              </select>
            </div>

            <div className="control-group">
              <button onClick={handleExport} className="btn btn-secondary btn-sm">
                Export All
              </button>
              {recipes.length > 0 && (
                <button onClick={handleClearAll} className="btn btn-danger btn-sm">
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* Recipe List */}
          {filteredRecipes.length === 0 ? (
            <div className="empty-state">
              <p className="empty-text">
                No recipes match your search or filter criteria.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilterBy("all");
                }}
                className="btn btn-secondary"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="recipes-grid">
              {filteredRecipes.map((recipe) => (
                <Link
                  key={recipe.id}
                  to={`/recipe/${recipe.id}`}
                  className="recipe-card"
                >
                  <div className="recipe-card-header">
                    <h3 className="recipe-card-title">{recipe.name}</h3>
                    <div className="recipe-card-badges">
                      {recipe.favorite && (
                        <span className="badge badge-favorite" title="Favorite">
                          ★
                        </span>
                      )}
                      {recipe.completed && (
                        <span className="badge badge-completed" title="Completed">
                          ✓
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="recipe-card-details">
                    <span className="recipe-detail">
                      <span className="detail-label">Wax:</span>
                      <span className="detail-value">
                        {recipe.waxType.charAt(0).toUpperCase() +
                          recipe.waxType.slice(1)}
                      </span>
                    </span>
                    <span className="recipe-detail">
                      <span className="detail-label">Size:</span>
                      <span className="detail-value">
                        {recipe.containerSize}{" "}
                        {recipe.units === "metric" ? "ml" : "oz"}
                      </span>
                    </span>
                    <span className="recipe-detail">
                      <span className="detail-label">Scent:</span>
                      <span className="detail-value">{recipe.scentName}</span>
                    </span>
                    <span className="recipe-detail">
                      <span className="detail-label">Quantity:</span>
                      <span className="detail-value">{recipe.quantity}</span>
                    </span>
                  </div>

                  <div className="recipe-card-footer">
                    <span className="recipe-date">
                      {new Date(recipe.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Storage Warning */}
          {recipes.length > 80 && (
            <div className="alert alert-warning">
              <span className="alert-icon">⚠️</span>
              <span className="alert-text">
                You're approaching the 100 recipe limit. Consider exporting and
                deleting old recipes.
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
