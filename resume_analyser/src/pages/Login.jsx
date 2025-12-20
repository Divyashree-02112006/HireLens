import { useState } from "react";

function Login({ goToSignup, goToUpload }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    // Frontend validation
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Invalid email format");
      return;
    }

    try {
      const response = await fetch("${import.meta.env.VITE_BACKEND_URL}/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      // Login success
      alert("Login successful");
      goToUpload();

    } catch (error) {
      alert("Server error. Try again later.");
    }
  };


const styles = {
  container: {
    height: "calc(100vh - 60px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "380px",
    padding: "35px",
    background: "rgba(255,255,255,0.15)",
    borderRadius: "16px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "25px",
    border: "none",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "25px",
    background: "#00c6ff",
    border: "none",
    cursor: "pointer",
  },
  link: { marginTop: "15px", cursor: "pointer", textDecoration: "underline" },
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login</h2>

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        <p>
          Don't have an account?{" "}
          <span style={styles.link} onClick={goToSignup}>
            Signup
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;


