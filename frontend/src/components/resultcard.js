export default function ResultCard({ result }) {

  if (!result) return null;

  return (
    <div className="result-card">

      <h2>Prediction Result</h2>

      <h3>
        {result === 1
          ? "⚠ Disease Detected"
          : "✅ Healthy"}
      </h3>

    </div>
  );
}