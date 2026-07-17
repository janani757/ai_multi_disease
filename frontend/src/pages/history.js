import React, { useEffect, useState } from "react";
import { getHistory, deleteHistory } from "../services/historyservice";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await getHistory();

      console.log("History API Response:", res);
      console.log("History Data:", res.data);

      setHistory(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("History Error:", err);

      if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Response:", err.response.data);
      } else if (err.request) {
        console.log("No response received:", err.request);
      } else {
        console.log("Error:", err.message);
      }

      alert("Cannot connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  const removeHistory = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    try {
      await deleteHistory(id);
      loadHistory();
    } catch (err) {
      console.error(err);
      alert("Delete failed.");
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Prediction History</h1>

      {history.length === 0 ? (
        <h3>No Prediction History Found</h3>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Disease</th>
              <th>Prediction</th>
              <th>Probability</th>
              <th>Risk</th>
              <th>Recommendation</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.patient_name}</td>
                <td>{item.disease}</td>
                <td>{item.prediction}</td>
                <td>{item.probability}%</td>
                <td>{item.risk}</td>
                <td>{item.recommendation}</td>
                <td>{item.created_at}</td>
                <td>
                  <button onClick={() => removeHistory(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default History;