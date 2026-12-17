
import { useState } from "react";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://nextgen-web-studio.onrender.com/api/admin/login",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        }
      );

      if (!response.ok) {
        throw new Error("Invalid username or password.");
      }

      window.location.href = "/admin/dashboard";
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>NG</div>

        <h1 style={styles.heading}>Admin Login</h1>
        <p style={styles.subtitle}>
          THE URBAN PLATE · MANAGEMENT PORTAL
        </p>

        <form onSubmit={handleLogin}>
          <label style={styles.label}>Username</label>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter admin username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={styles.error}>{error}</p>}

          <button
            style={styles.button}
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <a href="/" style={styles.backLink}>
          ← Back to Website
        </a>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#171512",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#24211c",
    padding: "42px 35px",
    borderRadius: "14px",
    border: "1px solid #55452b",
    boxShadow: "0 15px 50px rgba(0,0,0,0.35)",
  },
  logo: {
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    background: "#c5a15b",
    color: "#171512",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "19px",
    margin: "0 auto 22px",
  },
  heading: {
    color: "#f5eee2",
    textAlign: "center",
    margin: "0 0 10px",
    fontSize: "28px",
  },
  subtitle: {
    color: "#c5a15b",
    textAlign: "center",
    fontSize: "10px",
    letterSpacing: "2px",
    marginBottom: "32px",
  },
  label: {
    display: "block",
    color: "#e8dfd0",
    fontSize: "13px",
    marginBottom: "9px",
    marginTop: "18px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px",
    background: "#171512",
    border: "1px solid #554b3c",
    borderRadius: "7px",
    color: "#ffffff",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "14px",
    marginTop: "25px",
    background: "#c5a15b",
    color: "#171512",
    border: "none",
    borderRadius: "7px",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer",
  },
  error: {
    color: "#ff8585",
    fontSize: "13px",
    marginTop: "15px",
  },
  backLink: {
    display: "block",
    textAlign: "center",
    marginTop: "25px",
    color: "#c5a15b",
    textDecoration: "none",
    fontSize: "13px",
  },
};

export default AdminLogin;
