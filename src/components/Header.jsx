// Header.jsx - Top navigation bar component
export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        {/* Brand / Logo */}
        <div className="header-brand">
          <div className="header-logo">🩸</div>
          <div>
            <div className="header-title">BloodConnect</div>
            <div className="header-subtitle">Community Blood Donor Finder</div>
          </div>
        </div>

        {/* Live indicator badge */}
        <div className="header-badge">
          <span className="header-badge-dot"></span>
          Live Donors
        </div>
      </div>
    </header>
  );
}
