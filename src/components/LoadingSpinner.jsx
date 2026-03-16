// LoadingSpinner.jsx - Displayed while API fetch is in progress
export default function LoadingSpinner() {
  return (
    <div className="loading-wrapper" role="status" aria-label="Loading donors">
      <div className="spinner-ring"></div>
      <p className="loading-text">Fetching donors from the community...</p>
    </div>
  );
}
