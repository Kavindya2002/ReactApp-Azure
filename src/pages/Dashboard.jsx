import { useState } from "react";

function Dashboard() {
  const [secret, setSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);

  const API_URL =
    "secure-api-app-b8gxahezdxa2hsgv.southeastasia-01.azurewebsites.net";

  const getSecret = async () => {
    setLoading(true);
    setError("");
    setSecret("");
    setShow(false);

    try {
      const response = await fetch(API_URL);

      // Check if server returned error
      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      const data = await response.text();

      if (!data) {
        throw new Error("Empty response from server");
      }

      setSecret(data);
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Failed to fetch secret from server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>🔐 Secure Dashboard</h1>

        <button onClick={getSecret} style={styles.button}>
          Get Secret
        </button>

        {loading && <p>Loading...</p>}

        {error && <p style={styles.error}>{error}</p>}

        {secret && (
          <div style={{ marginTop: "20px" }}>
            <p style={styles.secret}>
              {show ? secret : "••••••••••••••"}
            </p>
            <button onClick={() => setShow(!show)} style={styles.toggleBtn}>
              {show ? "Hide Secret" : "Show Secret"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "50px",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh"
  },
  card: {
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
    background: "white",
    textAlign: "center",
    width: "350px"
  },
  button: {
    padding: "10px 20px",
    borderRadius: "6px",
    border: "none",
    background: "#0078D4",
    color: "white",
    cursor: "pointer",
    fontSize: "16px"
  },
  toggleBtn: {
    marginTop: "10px",
    padding: "6px 14px",
    borderRadius: "6px",
    border: "none",
    background: "#444",
    color: "white",
    cursor: "pointer"
  },
  error: {
    color: "red",
    marginTop: "15px"
  },
  secret: {
    fontSize: "18px",
    fontWeight: "bold"
  }
};

export default Dashboard;
