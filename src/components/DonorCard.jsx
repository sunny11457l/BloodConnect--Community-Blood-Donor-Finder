// DonorCard.jsx - Individual donor card with request toggle
// Props:
//   donor       - donor object with all data
//   isRequested - boolean: true if "Request Sent" already
//   onRequest   - callback to toggle request status

export default function DonorCard({ donor, isRequested, onRequest }) {
  // Derive initials from donor name for avatar display
  const initials = donor.name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className={`donor-card ${!donor.isAvailable ? 'unavailable' : ''}`}>
      {/* Top row: Avatar + Blood Group Badge */}
      <div className="donor-card-top">
        <div className="donor-avatar" aria-label={`Donor ${donor.name}`}>
          {initials}
        </div>
        <div className="blood-group-badge">{donor.bloodGroup}</div>
      </div>

      {/* Donor Name & Username */}
      <div className="donor-name">{donor.name}</div>
      <div className="donor-username">@{donor.username}</div>

      {/* Info Grid: City + Availability */}
      <div className="donor-info-grid">
        <div className="donor-info-item">
          <div className="donor-info-label">📍 City</div>
          <div className="donor-info-value">{donor.city}</div>
        </div>

        <div className="donor-info-item">
          <div className="donor-info-label">Status</div>
          <div>
            {/* Conditional rendering: Available / Unavailable badge */}
            {donor.isAvailable ? (
              <span className="availability-badge available">
                <span className="availability-dot"></span>
                Available
              </span>
            ) : (
              <span className="availability-badge unavailable">
                <span className="availability-dot"></span>
                Unavailable
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Request Help Button - Toggle Interaction */}
      <button
        id={`request-btn-${donor.id}`}
        className={`request-btn ${isRequested ? 'sent' : 'idle'}`}
        onClick={() => !isRequested && donor.isAvailable && onRequest(donor.id)}
        disabled={!donor.isAvailable && !isRequested}
        aria-label={isRequested ? 'Request sent' : `Request help from ${donor.name}`}
      >
        {isRequested
          ? '✅ Request Sent'
          : donor.isAvailable
          ? '🩸 Request Help'
          : '🚫 Not Available'}
      </button>
    </div>
  );
}
