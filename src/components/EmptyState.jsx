// EmptyState.jsx - Shown when no donors match the filters
export default function EmptyState({ onReset }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🔍</div>
      <h2 className="empty-title">No Donors Found</h2>
      <p className="empty-desc">
        We couldn't find any donors matching your current filters. Try adjusting
        the blood group, city, or reset all filters to see all donors.
      </p>
      <button id="emptyResetBtn" className="empty-reset-btn" onClick={onReset}>
        Reset Filters
      </button>
    </div>
  );
}
