import { useStore } from "../store";
import store from "../store";

export default function Settings() {
  const { settings, recipes } = useStore();

  const handleUnitsChange = (units: "metric" | "imperial") => {
    store.setUnits(units);
  };

  const handleThemeChange = (theme: "light" | "dark" | "auto") => {
    store.setTheme(theme);
  };

  const storageUsed = new Blob([JSON.stringify(recipes)]).size;
  const storageMB = (storageUsed / (1024 * 1024)).toFixed(2);
  const storagePercent = Math.min((recipes.length / settings.maxSavedRecipes) * 100, 100);

  return (
    <div className="page-container settings-page">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Customize your Candle-Craft experience</p>
      </div>

      {/* Units Setting */}
      <section className="settings-section">
        <h2 className="section-title">Measurement Units</h2>
        <div className="setting-item">
          <div className="setting-info">
            <h3 className="setting-label">Preferred Unit System</h3>
            <p className="setting-description">
              Choose between metric (ml, g) or imperial (oz) measurements
            </p>
          </div>
          <div className="setting-control">
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="units"
                  value="metric"
                  checked={settings.units === "metric"}
                  onChange={() => handleUnitsChange("metric")}
                  className="radio-input"
                />
                <span className="radio-text">Metric (ml, g)</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="units"
                  value="imperial"
                  checked={settings.units === "imperial"}
                  onChange={() => handleUnitsChange("imperial")}
                  className="radio-input"
                />
                <span className="radio-text">Imperial (oz)</span>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Theme Setting */}
      <section className="settings-section">
        <h2 className="section-title">Appearance</h2>
        <div className="setting-item">
          <div className="setting-info">
            <h3 className="setting-label">Theme</h3>
            <p className="setting-description">
              Choose your preferred color scheme
            </p>
          </div>
          <div className="setting-control">
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="theme"
                  value="light"
                  checked={settings.theme === "light"}
                  onChange={() => handleThemeChange("light")}
                  className="radio-input"
                />
                <span className="radio-text">☀️ Light</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="theme"
                  value="dark"
                  checked={settings.theme === "dark"}
                  onChange={() => handleThemeChange("dark")}
                  className="radio-input"
                />
                <span className="radio-text">🌙 Dark</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="theme"
                  value="auto"
                  checked={settings.theme === "auto"}
                  onChange={() => handleThemeChange("auto")}
                  className="radio-input"
                />
                <span className="radio-text">⚙️ Auto</span>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Storage Info */}
      <section className="settings-section">
        <h2 className="section-title">Storage</h2>
        <div className="storage-info">
          <div className="storage-stat">
            <span className="stat-label">Saved Recipes:</span>
            <span className="stat-value">
              {recipes.length} / {settings.maxSavedRecipes}
            </span>
          </div>
          <div className="storage-bar">
            <div
              className="storage-bar-fill"
              style={{ width: `${storagePercent}%` }}
            />
          </div>
          <p className="storage-text">
            Using approximately {storageMB} MB of local storage
          </p>
          {storagePercent > 80 && (
            <div className="alert alert-warning">
              <span className="alert-icon">⚠️</span>
              <span className="alert-text">
                You're running low on storage space. Consider deleting old recipes or
                exporting them for backup.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Data Management */}
      <section className="settings-section">
        <h2 className="section-title">Data Management</h2>
        <div className="data-actions">
          <div className="action-item">
            <div className="action-info">
              <h3 className="action-label">Export Recipes</h3>
              <p className="action-description">
                Download all your recipes as a JSON file for backup
              </p>
            </div>
            <button onClick={() => store.exportRecipes()} className="btn btn-secondary">
              Export All
            </button>
          </div>
          <div className="action-item">
            <div className="action-info">
              <h3 className="action-label">Clear All Data</h3>
              <p className="action-description">
                Delete all saved recipes permanently (cannot be undone)
              </p>
            </div>
            <button onClick={() => store.clearAllRecipes()} className="btn btn-danger">
              Clear All
            </button>
          </div>
        </div>
      </section>

      {/* App Info */}
      <section className="settings-section">
        <h2 className="section-title">About</h2>
        <div className="app-info">
          <div className="info-row">
            <span className="info-label">Version:</span>
            <span className="info-value">1.0.0</span>
          </div>
          <div className="info-row">
            <span className="info-label">Last Updated:</span>
            <span className="info-value">January 2026</span>
          </div>
          <div className="info-row">
            <span className="info-label">Data Storage:</span>
            <span className="info-value">Local Only (Browser)</span>
          </div>
          <div className="info-row">
            <span className="info-label">Privacy:</span>
            <span className="info-value">No data collection</span>
          </div>
        </div>
        <p className="app-note">
          All your recipes and settings are stored locally on your device. We don't
          collect any personal information or track your usage.
        </p>
      </section>

      {/* Support Links */}
      <section className="settings-section">
        <h2 className="section-title">Support</h2>
        <div className="support-links">
          <a href="mailto:support@candlecraft.app" className="support-link">
            📧 Email Support
          </a>
          <a href="/guide" className="support-link">
            📖 User Guide
          </a>
          <a href="#privacy" className="support-link">
            🔒 Privacy Policy
          </a>
          <a href="#feedback" className="support-link">
            💬 Send Feedback
          </a>
        </div>
      </section>
    </div>
  );
}
