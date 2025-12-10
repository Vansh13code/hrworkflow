import React from "react";
import { useFlowStore } from "../flow/useFlowStore.js";
import { runWorkflowApi } from "../api/fakeServer.js";

export default function RunTesting() {
  const { nodes, edges, logRun } = useFlowStore();

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const runFlow = async () => {
    const canvas = document.querySelector(".react-flow");

    // Call mock API first (deliverable #4)
    const apiResult = await runWorkflowApi({ nodes, edges });
    const logLines = [];

    if (apiResult.errors.length) {
      logLines.push("⚠ Mock API found issues:");
      apiResult.errors.forEach((e) => logLines.push("• " + e));
      logRun(logLines);
      return;
    } else {
      logLines.push("✅ Mock API run summary:");
      apiResult.steps.forEach((s) => logLines.push("• " + s));
      logRun(logLines);
    }

    // ---- Visual animation (Pro mode) ----
    if (!nodes.length) return;

    canvas.classList.add("canvas-dim");

    // Progress bar
    let bar = document.createElement("div");
    bar.className = "progress-bar";
    bar.style.width = "0%";
    document.body.appendChild(bar);

    // Run nodes visually from left to right
    const ordered = [...nodes].sort((a, b) => a.position.x - b.position.x);

    for (let i = 0; i < ordered.length; i++) {
      const step = ordered[i];
      const nodeEl = document.querySelector(`[data-id="${step.id}"]`);
      if (!nodeEl) continue;

      // Spotlight
      const rect = nodeEl.getBoundingClientRect();
      let spot = document.createElement("div");
      spot.className = "spotlight";
      spot.style.top = rect.top + window.scrollY - 60 + "px";
      spot.style.left = rect.left + window.scrollX - 60 + "px";
      document.body.appendChild(spot);

      // Node animation
      nodeEl.classList.add("node-running-pro");

      // Outgoing edges + tracer dot
      const outgoing = edges.filter((e) => e.source === step.id);
      outgoing.forEach((edge) => {
        const edgePath = document.querySelector(
          `[data-id="edge-${edge.id}"] path`
        );
        if (!edgePath) return;

        edgePath.parentElement.classList.add("edge-running-pro");

        const svg = edgePath.parentNode;
        let dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.classList.add("tracer-dot");
        svg.appendChild(dot);

        let len = edgePath.getTotalLength();
        let pos = 0;
        let interval = setInterval(() => {
          if (pos > len) {
            clearInterval(interval);
            dot.remove();
            return;
          }
          const p = edgePath.getPointAtLength(pos);
          dot.setAttribute("cx", p.x);
          dot.setAttribute("cy", p.y);
          pos += 5;
        }, 16);
      });

      // Update progress bar
      bar.style.width = (((i + 1) / ordered.length) * 100).toFixed(0) + "%";

      await sleep(1100);
      spot.remove();
    }

    // Cleanup
    canvas.classList.remove("canvas-dim");
    document.querySelectorAll(".node-running-pro").forEach((n) =>
      n.classList.remove("node-running-pro")
    );
    document.querySelectorAll(".edge-running-pro").forEach((e) =>
      e.classList.remove("edge-running-pro")
    );
    bar.remove();
  };

  return (
    <div style={{ padding: "8px 0" }}>
      <h3>Workflow Test / Sandbox</h3>
      <button
        onClick={runFlow}
        style={{
          width: "100%",
          padding: "10px 14px",
          background: "#58a6ff",
          color: "black",
          borderRadius: 6,
          border: "none",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        🚀 Run Workflow (Mock API + Animation)
      </button>
    </div>
  );
}
