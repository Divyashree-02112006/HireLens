import { useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Upload from "./pages/Upload";
import Result from "./pages/Result";
import Skills from "./pages/Skills";
import History from "./pages/History";


function App() {
  const [page, setPage] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [resultData, setResultData] = useState(null);
  

  return (
    <>
      {/* NAVBAR */}
     <div style={styles.navbar}>
  <div style={styles.brand}>HIRELENS</div>

  <div style={styles.navLinks}>
    <button style={styles.navBtn} onClick={() => setPage("home")}>Home</button>
    <button style={styles.navBtn} onClick={() => setPage("login")}>Login</button>
    <button style={styles.navBtn} onClick={() => setPage("signup")}>Signup</button>
    <button style={styles.uploadBtn} onClick={() => setPage("upload")}>
      Upload Resume
    </button>
    <button style={styles.navBtn} onClick={() => setPage("history")}>
    History
    </button>

  </div>
</div>


      {/* PAGE RENDER */}
      {page === "home" && (
        <Home
          isLoggedIn={isLoggedIn}
          goToUpload={() => setPage("upload")}
          goToSkills={() => setPage("skills")}
          goToLogin={() => setPage("login")}
          goToSignup={() => setPage("signup")}
          
        />
      )}

      {page === "login" && (
        <Login
          goToSignup={() => setPage("signup")}
          goToUpload={() => {
            setIsLoggedIn(true);
            setPage("upload");
          }}  
        />
      )}


      {page === "signup" && <Signup goToLogin={() => setPage("login")} />}
      

{page === "upload" && (
  <Upload
    setResultData={setResultData}
    goToResult={() => setPage("result")}
  />
)}

{page === "result" && (
  <Result
    resultData={resultData}
    goToUpload={() => setPage("upload")}
  />
)}
{page === "history" && <History />}


      {page === "skills" && <Skills />}
    </>
  );
}

export default App;

const isMobile = window.innerWidth <= 768;
const styles = {
  navbar: {
    height: "60px",
    width: "100%",
    position: "fixed",
    top: 0,
    left: 0,
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
     alignItems: "center",
    justifyContent: "space-between",
    padding: "0 30px",
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(10px)",
    zIndex: 1000,
  },

  brand: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "white",
  },

  navLinks: {
    display: "flex",
    gap: "10px",
   //flexWrap: "wrap",
  },

  navBtn: {
    padding: "8px 18px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.4)",
    background: "transparent",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
  },

  uploadBtn: {
    padding: "8px 20px",
    borderRadius: "20px",
    border: "none",
    background: "linear-gradient(135deg,#00c6ff,#0072ff)",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
  },
};
