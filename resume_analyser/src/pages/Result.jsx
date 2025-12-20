import { isMobile } from "react-device-detect";


function Result({ resultData, goToUpload }) {

  const getFeedbackByScore = (score) => {
    if (score >= 90) {
      return [
        "Excellent resume structure",
        "Strong skill set",
        "Well-formatted and professional",
      ];
    } else if (score >= 80) {
      return [
        "Good resume structure",
        "Add a few more technical skills",
        "Minor formatting improvements needed",
      ];
    } else if (score >= 70) {
      return [
        "Average resume quality",
        "Improve skill descriptions",
        "Work on formatting and clarity",
      ];
    } else {
      return [
        "Resume needs major improvement",
        "Add relevant skills and projects",
        "Improve formatting and content",
      ];
    }
  };

  
  const score = resultData?.score || 0;
  const suggestions = getFeedbackByScore(score);

  
  const downloadFeedback = () => {
    const content =
      `Resume Analysis Result\n\n` +
      `Score: ${score}%\n\n` +
      `Feedback:\n` +
      suggestions.map((s, i) => `${i + 1}. ${s}`).join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "resume-feedback.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2>Resume Analysis Result</h2>

        <p style={{ fontWeight: "bold" }}>Resume Score: {score}%</p>

        <div style={progressOuter}>
          <div
            style={{
              ...progressInner,
              width: `${score}%`,
              background:
                score >= 80
                  ? "linear-gradient(90deg,#00c6ff,#0072ff)"
                  : "linear-gradient(90deg,#ff9966,#ff5e62)",
            }}
          />
        </div>

        <ul style={{ textAlign: "left", marginTop: "15px" }}>
          {suggestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <div style={btnRow}>
          <button style={btn} onClick={goToUpload}>
            Upload Again
          </button>
          <button style={btn} onClick={downloadFeedback}>
            Download
          </button>
        </div>
      </div>
    </div>
  );
}

export default Result;

const isMobile = window.innerWidth <= 768;

const container = {
  height: "calc(100vh - 70px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const card = {
  width: isMobile ? "90%" : "420px",
  padding: "30px",
  background: "rgba(255,255,255,0.15)",
  borderRadius: "16px",
  color: "white",
};

const progressOuter = {
  width: "100%",
  height: "14px",
  background: "rgba(255,255,255,0.3)",
  borderRadius: "10px",
  overflow: "hidden",
  marginTop: "8px",
};

const progressInner = {
  height: "100%",
  transition: "width 0.6s ease",
};

const btnRow = {
  display: "flex",
  gap: "15px",
  marginTop: "20px",
  justifyContent: "center",
  flexDirection: isMobile ? "column" : "row",
};

const btn = {
  padding: "10px 22px",
  borderRadius: "20px",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
};
