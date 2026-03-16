// StatsBar.jsx - Shows key statistics about donors
export default function StatsBar({ donors, filteredDonors }) {
  // Derived state: compute counts from arrays
  const totalDonors = donors.length;
  const availableDonors = donors.filter((d) => d.isAvailable).length;
  const filteredAvailable = filteredDonors.filter((d) => d.isAvailable).length;

  // Count unique blood groups
  const bloodGroups = new Set(donors.map((d) => d.bloodGroup)).size;

  return (
    <div className="stats-bar">
      {/* Highlight card: available donors currently shown */}
      <div className="stat-card highlight">
        <div className="stat-value">{filteredAvailable}</div>
        <div className="stat-label">Available Now</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{filteredDonors.length}</div>
        <div className="stat-label">Showing</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{availableDonors}</div>
        <div className="stat-label">Total Available</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{totalDonors}</div>
        <div className="stat-label">Total Donors</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{bloodGroups}</div>
        <div className="stat-label">Blood Groups</div>
      </div>
    </div>
  );
}
