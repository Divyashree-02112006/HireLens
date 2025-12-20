import { isMobile } from "react-device-detect";


function Home({ 
  goToLogin, 
  goToSignup, 
  goToUpload, 
  goToSkills, 
  isLoggedIn 
}) {



  const handleResumeClick = () => {
    if (isLoggedIn) {
      goToUpload();
    } else {
      alert("Please Login or Signup to upload resume");
      goToLogin();
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>HireLens</h1>

      <p style={styles.subtitle}>
        Smart resume analysis with skill extraction and scoring
      </p>

      <div style={styles.row}>
        <div style={styles.resumeCard} onClick={handleResumeClick}>
          <h2>Resume</h2>
          <p>Upload & analyze resumes</p>
        </div>

        <div style={styles.skillsCard} onClick={goToSkills}>
          <h2>Skills</h2>
          <p>View extracted skills</p>
        </div>
      </div>

      <div style={styles.about}>
        <h3>About</h3>
        <p>
          Resume Analyzer evaluates resumes, generates scores, and suggests
          improvements using modern web technologies.
        </p>
      </div>

      <div style={styles.btnRow}>
        <button style={styles.loginBtn} onClick={goToLogin}>Login</button>
        <button style={styles.signupBtn} onClick={goToSignup}>Signup</button>
      </div>
    </div>
  );
}

export default Home;

const isMobile = window.innerWidth <= 768;

const styles = {
  page: {
    minHeight: "calc(100vh - 60px)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    textAlign: "center",
  },

  title: {
    fontSize: "46px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "16px",
    opacity: 0.85,
    marginBottom: "40px",
  },

  row: {
    display: "flex",
    gap: "35px",
    marginBottom: "35px",
    flexDirection: isMobile ? "column" : "row",//mobile responsive UI
  },

  resumeCard: {
   width: isMobile ? "90%" : "260px",
    padding: "35px 20px",
    borderRadius: "18px",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
    cursor: "pointer",
  },

  skillsCard: {
    width: isMobile ? "90%" : "260px",
    padding: "35px 20px",
    borderRadius: "18px",
    background: "linear-gradient(135deg,#43cea2,#185a9d)",
    boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
    cursor: "pointer",
  },

  about: {
    maxWidth: "600px",
    padding: "25px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.12)",
    marginBottom: "30px",
  },

  btnRow: {
    display: "flex",
    gap: "20px",
  },

  loginBtn: {
    padding: "12px 34px",
    borderRadius: "25px",
    border: "none",
    background: "#00c6ff",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
  },

  signupBtn: {
    padding: "12px 34px",
    borderRadius: "25px",
    border: "none",
    background: "#ffeb3b",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
