import React from "react";
import { useFlowStore } from "../flow/useFlowStore.js";

export default function AiGuide() {
  const { getFlow, aiOutput, aiSet, updateNode } = useFlowStore();

  const runAi = () => {
    const f = getFlow();
    const tips = [];

    f.nodes.forEach((n) => {
      
      if (!n.data.title && (n.type === "taskBox" || n.type === "approveBox")) {
        updateNode(n.id, { title: n.type === "taskBox" ? "Task Step" : "Approval Step" });
        tips.push(`Title added to ${n.id}.`);
      }

      
      if (n.type === "taskBox" && !n.data.person) {
        updateNode(n.id, { person: "HR" });
        tips.push(`Assigned default HR to ${n.id}.`);
      }

      
      if (n.type === "autoBox" && !n.data.action) {
        updateNode(n.id, { action: "Auto-Generated Action" });
        tips.push(`Default automation action applied on ${n.id}.`);
      }
    });

    if (tips.length === 0) {
      tips.push("Flow is already clean. No fixes needed.");
    }

    aiSet(tips);
  };

  return (
    <div>
      <h3>AI Assistant</h3>

      <button className="btnSmall" onClick={runAi}>
        Auto-Fix Workflow
      </button>

      <div style={{ marginTop: 10, fontSize: 12 }}>
        {aiOutput.map((t, i) => (
          <div key={i}>• {t}</div>
        ))}
      </div>
    </div>
  );
}
