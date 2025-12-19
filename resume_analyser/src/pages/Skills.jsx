function Skills() {
  return (
    <div style={container}>
      <div style={card}>
        <h2>Skills Analysis</h2>

        <ul style={list}>
          <li>JavaScript</li>
          <li>React</li>
          <li>Node.js</li>
          <li>MongoDB</li>
          <li>HTML & CSS</li>
        </ul>

        <p style={info}>
          These skills are commonly recommended for modern web development.
        </p>
      </div>
    </div>
  );
}

export default Skills;

/* -------- STYLES -------- */

const container = {
    
  height: "calc(100vh - 60px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const card = {
  width: "420px",
  padding: "35px",
  background: "rgba(255,255,255,0.15)",
  borderRadius: "16px",
};

const list = {
  margin: "20px 0",
  lineHeight: "1.8",
};

const info = {
  marginTop: "15px",
  fontSize: "14px",
};
