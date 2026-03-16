// App.jsx - Root component: fetches data, manages all state
import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import StatsBar from './components/StatsBar.jsx';
import FilterBar from './components/FilterBar.jsx';
import DonorCard from './components/DonorCard.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import EmptyState from './components/EmptyState.jsx';

// Static blood group pool - assigned deterministically to each user
const BLOOD_GROUPS = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'];

// Static city list - mapped to users by index
const CITIES = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Hyderabad',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
];

/**
 * mapUserToDonor
 * Transforms a JSONPlaceholder user object into a donor object.
 * Blood group and city are assigned deterministically using user.id
 * so the data remains consistent on every render.
 */
function mapUserToDonor(user) {
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    // Assign blood group by cycling through the BLOOD_GROUPS array
    bloodGroup: BLOOD_GROUPS[(user.id - 1) % BLOOD_GROUPS.length],
    // Assign city by cycling through the CITIES array
    city: CITIES[(user.id - 1) % CITIES.length],
    // Availability: users with odd ids are available (simple deterministic rule)
    isAvailable: user.id % 2 !== 0,
    phone: user.phone,
  };
}

export default function App() {
  // ── State declarations ──────────────────────────────────────────
  const [donors, setDonors] = useState([]);           // raw donor list from API
  const [loading, setLoading] = useState(true);       // loading state for fetch
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All'); // filter: blood group
  const [citySearch, setCitySearch] = useState('');   // filter: city search text
  const [sortOrder, setSortOrder] = useState('available'); // sort: 'available' | 'name'
  // requestStatus: object keyed by donor id → true means "Request Sent"
  const [requestStatus, setRequestStatus] = useState({});

  // ── useEffect: Fetch donors on component mount ──────────────────
  useEffect(() => {
    async function fetchDonors() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Network response was not ok');
        const users = await response.json();
        // Map each API user to a donor object
        const mappedDonors = users.map(mapUserToDonor);
        setDonors(mappedDonors);
      } catch (error) {
        console.error('Failed to fetch donors:', error);
      } finally {
        // Always stop loading, even on error
        setLoading(false);
      }
    }

    fetchDonors();
  }, []); // Empty dependency array → runs once on mount

  // ── Handler: Toggle "Request Sent" for a donor ─────────────────
  function handleRequest(donorId) {
    setRequestStatus((prev) => ({
      ...prev,
      [donorId]: true, // Toggle to "sent" (one-way toggle)
    }));
  }

  // ── Handler: Reset all filters & search ────────────────────────
  function handleReset() {
    setSelectedBloodGroup('All');
    setCitySearch('');
    setSortOrder('available');
  }

  // ── Derived state: filter + sort pipeline ──────────────────────
  // Step 1: Filter by blood group
  const afterBloodGroupFilter =
    selectedBloodGroup === 'All'
      ? donors
      : donors.filter((d) => d.bloodGroup === selectedBloodGroup);

  // Step 2: Filter by city search (case-insensitive)
  const afterCityFilter = citySearch.trim()
    ? afterBloodGroupFilter.filter((d) =>
        d.city.toLowerCase().includes(citySearch.toLowerCase())
      )
    : afterBloodGroupFilter;

  // Step 3: Sort - available-first OR alphabetically by name
  const filteredDonors = [...afterCityFilter].sort((a, b) => {
    if (sortOrder === 'available') {
      // Available donors first; within same group, sort by name
      if (a.isAvailable !== b.isAvailable) return a.isAvailable ? -1 : 1;
    }
    // Sort alphabetically by name
    return a.name.localeCompare(b.name);
  });

  // ── Render ──────────────────────────────────────────────────────
  return (
    <>
      <Header />

      <main className="app-container">
        {/* Stats Bar - only shown after data loads */}
        {!loading && (
          <StatsBar donors={donors} filteredDonors={filteredDonors} />
        )}

        {/* Filter Bar - always rendered (disabled visually while loading) */}
        <FilterBar
          selectedBloodGroup={selectedBloodGroup}
          onBloodGroupChange={setSelectedBloodGroup}
          citySearch={citySearch}
          onCitySearchChange={setCitySearch}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          onReset={handleReset}
        />

        {/* Conditional Rendering: Loading / Empty / Donor List */}
        {loading ? (
          <LoadingSpinner />
        ) : filteredDonors.length === 0 ? (
          <EmptyState onReset={handleReset} />
        ) : (
          <>
            {/* Section Header with count badge */}
            <div className="donor-section-header">
              <h1 className="donor-section-title">🩸 Blood Donors</h1>
              <span className="donor-count-badge">
                {filteredDonors.length} donor{filteredDonors.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Donor Grid - renders list using map() with unique keys */}
            <div className="donor-grid">
              {filteredDonors.map((donor) => (
                <DonorCard
                  key={donor.id}           // Unique key for each list item
                  donor={donor}
                  isRequested={!!requestStatus[donor.id]}
                  onRequest={handleRequest}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        Built with <span>❤️</span> to save lives · BloodConnect © 2025
      </footer>
    </>
  );
}
