import React from "react";

export default function Dashboard({ newFlow, continueFlow }) {
  const saved = localStorage.getItem("flowData");

  return (
    <div style={styles.container}>
      
      <h1 style={styles.heading}>Welcome Back, Vansh 👋</h1>

      {saved ? (
        <div style={styles.box}>
          <p style={styles.text}>You have an existing workflow saved.</p>

          <button style={styles.primaryBtn} onClick={continueFlow}>
            Continue Workflow →
          </button>

          <button style={styles.secondaryBtn} onClick={newFlow}>
            Start New Workflow
          </button>
        </div>
      ) : (
        <div style={styles.box}>
          <p style={styles.text}>No saved workflows found.</p>

          <button style={styles.primaryBtn} onClick={newFlow}>
            Create New Workflow →
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #141e30, #243b55)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Inter",
  },
  heading: {
    fontSize: 36,
    marginBottom: 30,
  },
  box: {
    padding: "30px 40px",
    background: "#1f2937",
    borderRadius: 12,
    textAlign: "center",
    boxShadow: "0 0 15px rgba(0,0,0,0.4)"
  },
  text: {
    fontSize: 18,
    marginBottom: 20
  },
  primaryBtn: {
    padding: "12px 28px",
    fontSize: 16,
    marginBottom: 10,
    borderRadius: 8,
    background: "#58a6ff",
    border: "none",
    cursor: "pointer",
    color: "black",
    width: "100%"
  },
  secondaryBtn: {
    padding: "12px 28px",
    fontSize: 16,
    marginBottom: 10,
    borderRadius: 8,
    background: "#374151",
    border: "none",
    cursor: "pointer",
    color: "white",
    width: "100%"
  }
};
