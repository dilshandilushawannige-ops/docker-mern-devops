
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Connecting...");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.json();
      })
      .then((data) => setMessage(data.message))
      .catch(() => setError("Cannot connect to backend"));
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Docker MERN DevOps Project</h1>
      <h2>Frontend Status</h2>
      <p>{error || message}</p>
    </div>
  );
}

export default App;
