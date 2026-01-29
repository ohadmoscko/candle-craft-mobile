import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { WaxType, UnitSystem } from "../types";
import { generateRecipe } from "../services/gemini";
import store from "../store";

export default function Wizard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form state
  const [waxType, setWaxType] = useState<WaxType>("soy");
  const [containerSize, setContainerSize] = useState("250");
  const [quantity, setQuantity] = useState("1");
  const [scent, setScent] = useState("");
  const [vibe, setVibe] = useState("");
  const [units, setUnits] = useState<UnitSystem>(
    store.getState().settings.units
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const recipe = await generateRecipe(
        waxType,
        parseFloat(containerSize),
        parseInt(quantity),
        scent || "Unscented",
        vibe,
        units
      );

      store.addRecipe(recipe);
      store.setCurrentRecipe(recipe);
      navigate(`/recipe/${recipe.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate recipe");
      setLoading(false);
    }
  };

  return (
    <div className="page-container wizard-page">
      <div className="wizard-header">
        <h1 className="page-title">Create Candle Recipe</h1>
        <p className="page-subtitle">
          Tell us about your materials and we'll generate a precise recipe with AI.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="wizard-form">
        {/* Wax Type */}
        <div className="form-group">
          <label htmlFor="wax-type" className="form-label">
            Wax Type *
          </label>
          <select
            id="wax-type"
            value={waxType}
            onChange={(e) => setWaxType(e.target.value as WaxType)}
            className="form-select"
            required
          >
            <option value="soy">Soy Wax</option>
            <option value="paraffin">Paraffin Wax</option>
            <option value="beeswax">Beeswax</option>
            <option value="coconut">Coconut Wax</option>
            <option value="palm">Palm Wax</option>
            <option value="gel">Gel Wax</option>
          </select>
        </div>

        {/* Container Size */}
        <div className="form-group">
          <label htmlFor="container-size" className="form-label">
            Container Size *
          </label>
          <div className="input-with-unit">
            <input
              type="number"
              id="container-size"
              value={containerSize}
              onChange={(e) => setContainerSize(e.target.value)}
              min="1"
              step="any"
              className="form-input"
              required
            />
            <select
              value={units}
              onChange={(e) => setUnits(e.target.value as UnitSystem)}
              className="form-select-inline"
            >
              <option value="metric">ml</option>
              <option value="imperial">oz</option>
            </select>
          </div>
          <p className="form-help">
            {units === "metric"
              ? "Common sizes: 120ml, 250ml, 500ml"
              : "Common sizes: 4oz, 8oz, 16oz"}
          </p>
        </div>

        {/* Quantity */}
        <div className="form-group">
          <label htmlFor="quantity" className="form-label">
            Number of Candles *
          </label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
            max="50"
            className="form-input"
            required
          />
        </div>

        {/* Scent */}
        <div className="form-group">
          <label htmlFor="scent" className="form-label">
            Scent / Fragrance
          </label>
          <input
            type="text"
            id="scent"
            value={scent}
            onChange={(e) => setScent(e.target.value)}
            placeholder="e.g., Lavender, Vanilla, Unscented"
            className="form-input"
            maxLength={100}
          />
          <p className="form-help">Leave blank for unscented candles</p>
        </div>

        {/* Vibe (Optional) */}
        <div className="form-group">
          <label htmlFor="vibe" className="form-label">
            Vibe / Intention (Optional)
          </label>
          <input
            type="text"
            id="vibe"
            value={vibe}
            onChange={(e) => setVibe(e.target.value)}
            placeholder="e.g., Relaxing, Energizing, Romantic"
            className="form-input"
            maxLength={200}
          />
          <p className="form-help">
            Helps AI suggest complementary fragrance notes
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="alert alert-error">
            <span className="alert-icon">⚠️</span>
            <span className="alert-text">{error}</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="form-actions">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="btn btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span>
                Generating Recipe...
              </>
            ) : (
              "Generate Recipe"
            )}
          </button>
        </div>
      </form>

      {/* Info Box */}
      <div className="info-box">
        <h3 className="info-title">💡 Pro Tips</h3>
        <ul className="info-list">
          <li>Start with standard 8% fragrance load for most waxes</li>
          <li>Soy wax works best at 180-185°F melt temperature</li>
          <li>Pour temperature affects surface finish and scent throw</li>
          <li>First burn should reach full melt pool to prevent tunneling</li>
        </ul>
      </div>
    </div>
  );
}
