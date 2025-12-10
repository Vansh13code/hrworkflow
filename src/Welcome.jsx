import React from "react";

export default function Welcome({ go }) {
  return (
    <div style={styles.container}>
      
      <h1 style={styles.title}>Workflow Automation Builder</h1>

      <h2 style={styles.subTitle}>
        Made By: <span style={{ color: "#58a6ff" }}>Vansh Batra 👋</span>
      </h2>

      <p style={styles.text}>
        Create HR workflows, automate tasks, approvals, AI steps, and notifications visually.
      </p>

      <button style={styles.button} onClick={go}>
        Continue →
      </button>
    </div>
  );
}

const styles = {
  container: {
    animation: "fadeIn 1.2s ease",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    color: "white",
    textAlign: "center",
    fontFamily: "Inter",
    padding: 20
  },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 10,
    animation: "slideUp 1s ease"
  },
  subTitle: {
    fontSize: 22,
    opacity: 0.9,
    animation: "slideUp 1.3s ease"
  },
  text: {
    marginTop: 15,
    fontSize: 16,
    maxWidth: 450,
    animation: "fadeIn 1.6s ease"
  },
  button: {
    marginTop: 35,
    padding: "15px 35px",
    fontSize: 18,
    borderRadius: 8,
    background: "#58a6ff",
    border: "none",
    cursor: "pointer",
    color: "black",
    animation: "fadeIn 1.8s ease"
  }
};
