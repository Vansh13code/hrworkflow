import React from "react";
import { useFlowStore } from "../flow/useFlowStore.js";

export default function ExportImport() {
  const { getFlow } = useFlowStore();

  const downloadJson = () => {
    const data = JSON.stringify(getFlow(), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "workflow.json";
    link.click();
  };

  return (
    <div>
      <h3>Export Flow</h3>
      <button className="btnSmall" onClick={downloadJson}>
        Download JSON
      </button>
    </div>
  );
}
