export default function TrustScoreCard({ score }) {
  let status = "HIGH TRUST";
  if (score <= 80 && score > 50) {
    status = "MEDIUM TRUST";
  } else if (score <= 50) {
    status = "LOW TRUST";
  }

  return (
    <div className="trust-card">
      <h3>{status}</h3>
      <p>Score: {score}</p>
    </div>
  );
}
