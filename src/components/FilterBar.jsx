// FilterBar.jsx - Dropdown, search, and sort controls
// ALL_BLOOD_GROUPS: static list of valid blood group options
export const ALL_BLOOD_GROUPS = ['All', 'A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'];

export default function FilterBar({
  selectedBloodGroup,
  onBloodGroupChange,
  citySearch,
  onCitySearchChange,
  sortOrder,
  onSortChange,
  onReset,
}) {
  return (
    <div className="filter-section">
      <div className="filter-section-title">🔍 Filter &amp; Search Donors</div>

      <div className="filter-controls">
        {/* Blood Group Dropdown Filter */}
        <div className="filter-group">
          <label className="filter-label" htmlFor="bloodGroupSelect">
            Blood Group
          </label>
          <select
            id="bloodGroupSelect"
            className="filter-select"
            value={selectedBloodGroup}
            onChange={(e) => onBloodGroupChange(e.target.value)}
          >
            {ALL_BLOOD_GROUPS.map((group) => (
              <option key={group} value={group}>
                {group === 'All' ? '🩸 All Blood Groups' : group}
              </option>
            ))}
          </select>
        </div>

        {/* City Search Input */}
        <div className="filter-group">
          <label className="filter-label" htmlFor="citySearch">
            Search by City
          </label>
          <input
            id="citySearch"
            type="text"
            className="filter-input"
            placeholder="e.g. Mumbai, Delhi..."
            value={citySearch}
            onChange={(e) => onCitySearchChange(e.target.value)}
          />
        </div>

        {/* Sort Toggle */}
        <div className="filter-group">
          <div className="filter-label">Sort By</div>
          <div className="sort-toggle-group">
            <button
              id="sortAvailable"
              className={`sort-btn ${sortOrder === 'available' ? 'active' : ''}`}
              onClick={() => onSortChange('available')}
            >
              ✅ Available First
            </button>
            <button
              id="sortName"
              className={`sort-btn ${sortOrder === 'name' ? 'active' : ''}`}
              onClick={() => onSortChange('name')}
            >
              🔤 Name A-Z
            </button>
          </div>
        </div>

        {/* Reset Button */}
        <div className="filter-group" style={{ maxWidth: '120px' }}>
          <div className="filter-label">&nbsp;</div>
          <button id="resetFilters" className="reset-btn" onClick={onReset}>
            ✕ Reset
          </button>
        </div>
      </div>
    </div>
  );
}
