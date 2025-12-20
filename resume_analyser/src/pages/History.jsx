import { useEffect, useState } from "react";
import { isMobile } from "react-device-detect";
function History() {
  const [resumes, setResumes] = useState([]);

  const fetchHistory = async () => {
    const res = await fetch("${import.meta.env.VITE_BACKEND_URL}/api/history");
    const data = await res.json();
    setResumes(data);
  };

  const deleteResume = async (id) => {
    await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/history/${id}`, {
      method: "DELETE",
    });
    fetchHistory(); 
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div style={container}>
  <div style={card}>
    <h2 style={title}>Resume History</h2>

    {resumes.length === 0 && (
      <p style={emptyText}>No resumes uploaded yet</p>
    )}

    {resumes.map((r) => (
      <div key={r._id} style={row}>
        <div style={fileInfo}>
          <span style={fileName}>{r.originalFileName}</span>
          <span style={scoreText}>Score: {r.score}%</span>
        </div>

        <button style={deleteBtn} onClick={() => deleteResume(r._id)}>
          Delete
        </button>
      </div>
    ))}
  </div>
</div>

  );
}

export default History;




const container = {
  minHeight: "calc(100vh - 60px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const card = {
  width: isMobile ? "92%" : "520px",
  padding: "30px",
  background: "rgba(255,255,255,0.15)",
  borderRadius: "18px",
  color: "white",
  boxShadow: "0 15px 35px rgba(0,0,0,0.4)",
};

const title = {
  textAlign: "center",
  marginBottom: "25px",
};

const emptyText = {
  textAlign: "center",
  opacity: 0.8,
};

const row = {
  display: "flex",
  flexDirection: isMobile ? "column" : "row",
  alignItems: isMobile ? "flex-start" : "center",
  justifyContent: "space-between",
  gap: isMobile ? "10px" : "0",
  padding: "12px 15px",
  marginBottom: "12px",
  borderRadius: "12px",
  background: "rgba(255,255,255,0.12)",
};

const fileInfo = {
  display: "flex",
  flexDirection: "column",
};

const fileName = {
  fontWeight: "bold",
  fontSize: "14px",
};

const scoreText = {
  fontSize: "13px",
  opacity: 0.85,
};

const deleteBtn = {
  padding: "6px 14px",
  borderRadius: "18px",
  border: "none",
  cursor: "pointer",
  background: "linear-gradient(135deg,#ff416c,#ff4b2b)",
  color: "white",
  fontSize: "12px",
  fontWeight: "bold",
};
