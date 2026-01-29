import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🕯️</span>
            <span className="logo-text">Candle-Craft</span>
          </Link>
          <nav className="main-nav">
            <Link to="/" className={`nav-link ${isActive("/")}`}>
              Home
            </Link>
            <Link to="/saved" className={`nav-link ${isActive("/saved")}`}>
              Saved
            </Link>
            <Link to="/troubleshoot" className={`nav-link ${isActive("/troubleshoot")}`}>
              Troubleshoot
            </Link>
            <Link to="/settings" className={`nav-link ${isActive("/settings")}`}>
              Settings
            </Link>
          </nav>
        </div>
      </header>

      <main className="app-main">{children}</main>

      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-links">
            <Link to="/guide" className="footer-link">
              Guide
            </Link>
            <a href="#privacy" className="footer-link">
              Privacy
            </a>
            <a href="mailto:support@candlecraft.app" className="footer-link">
              Support
            </a>
          </div>
          <p className="footer-text">© 2026 Candle-Craft. No data collected.</p>
        </div>
      </footer>
    </div>
  );
}
