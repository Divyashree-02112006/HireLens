import { useState } from "react";

function Signup({ goToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async () => {
    // Frontend validation
    if (!name || !email || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Invalid email format");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("${import.meta.env.VITE_BACKEND_URL}/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Signup successful. Please login.");
      goToLogin();

    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Signup</h2>

        <input style={styles.input} placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input style={styles.input} placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Confirm Password" onChange={(e) => setConfirmPassword(e.target.value)} />

        <button style={styles.button} onClick={handleSignup}>
          Create Account
        </button>

        <p>
          Already have an account?{" "}
          <span style={styles.link} onClick={goToLogin}>
            Login
            </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;

const styles={
 container : {
  
  height: "calc(100vh - 80px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
},

 card : {
  width: "380px",
  padding: "35px",
  background: "rgba(255,255,255,0.15)",
  borderRadius: "16px",
  textAlign: "center",
},

 input : {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "25px",
  border: "none",
},

 button : {
  width: "100%",
  padding: "12px",
  borderRadius: "25px",
  background: "#ffeb3b",
  border: "none",
  cursor: "pointer",
},

 link : { marginTop: "15px" ,cursor: "pointer",textDecoration: "underline"},
 linkBtn : { cursor: "pointer", textDecoration: "underline" }
}