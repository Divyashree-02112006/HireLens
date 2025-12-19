import { useState } from "react";

function Upload({ setResultData, goToResult }) {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please upload a resume");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Upload failed");
        return;
      }

      setResultData(data);   // IMPORTANT
      goToResult();          // Navigate only after data is set

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={title}>Upload Resume</h2>

        <label style={uploadBox}>
          Click to upload Resume
          <br />
          <small>(PDF / DOC)</small>
          <input
            type="file"
            hidden
            accept=".pdf,.doc,.docx"
            onChange={(e) => {
              setFile(e.target.files[0]);
              setFileName(e.target.files[0].name);
            }}
          />
        </label>

        {/* ✅ FILE STATUS */}
        {fileName && (
          <p style={{ marginBottom: "10px", color: "#a8ffbf" }}>
            ✔ {fileName} uploaded
          </p>
        )}

        <button style={analyzeBtn} onClick={handleAnalyze}>
          Analyze Resume
        </button>
      </div>
    </div>
  );
}

export default Upload;


const container = {
  height: "calc(100vh - 70px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const card = {
  width: "420px",
  padding: "30px",
  background: "rgba(255,255,255,0.15)",
  borderRadius: "18px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "20px",
};

const title = {
  marginBottom: "5px",
};

const uploadBox = {
  width: "100%",
  height: "130px",
  border: "2px dashed rgba(255,255,255,0.6)",
  borderRadius: "14px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",
  textAlign: "center",
};

const analyzeBtn = {
  width: "100%",
  padding: "12px",
  borderRadius: "25px",
  border: "none",
  cursor: "pointer",
  background: "#00b4ff",
  color: "white",
  fontWeight: "bold",
};
