import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/auth/register", {
        username,
        password,
      });
      setResponse(res.data);
      setUsername("");
      setPassword("");
    } catch (e) {
      if (e.response) setResponse(e.response.data);
      else setResponse("Network error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.logo}>Java</h1>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>
            Sign Up
          </button>
          {response && (
            <p
              style={
                response.toLowerCase().includes("success")
                  ? styles.success
                  : styles.error
              }
            >
              {response}
            </p>
          )}
        </form>
        <p style={styles.bottomText}>
          Already have an account?{" "}
          <a href="/login" style={styles.link}>
            Log In
          </a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fdfbfb, #ebedee)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    background: "#fff",
    padding: "50px 40px",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
    width: "350px",
    textAlign: "center",
  },
  logo: {
    fontFamily: "'Grand Hotel', cursive",
    fontSize: "40px",
    color: "#262626",
    marginBottom: "25px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "12px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #dbdbdb",
    backgroundColor: "#fafafa",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    padding: "12px",
    marginTop: "12px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#0095f6",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "14px",
    cursor: "pointer",
  },
  bottomText: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#8e8e8e",
  },
  link: {
    color: "#0095f6",
    textDecoration: "none",
    fontWeight: "bold",
  },
  success: {
    marginTop: "12px",
    color: "green",
    fontWeight: "bold",
    fontSize: "14px",
  },
  error: {
    marginTop: "12px",
    color: "red",
    fontWeight: "bold",
    fontSize: "14px",
  },
};

export default Register;
