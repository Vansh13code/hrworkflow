import React from "react";
import { useFlowStore } from "../flow/useFlowStore.js";

export default function TemplatesPanel() {
  const { loadTemplate } = useFlowStore();

  return (
    <div style={{ marginTop: 10 }}>
      <h3>Templates</h3>
      <div style={{ fontSize: 12, marginBottom: 6 }}>
        Quick-start flows for demo:
      </div>
      <button className="btnSmall" onClick={() => loadTemplate("onboarding")}>
        Onboarding Flow
      </button>
      <br />
      <button className="btnSmall" onClick={() => loadTemplate("leave")}>
        Leave Request Flow
      </button>
      <br />
      <button className="btnSmall" onClick={() => loadTemplate("exit")}>
        Exit Process Flow
      </button>
    </div>
  );
}
