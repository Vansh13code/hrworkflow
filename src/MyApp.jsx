import React, { useState, useEffect } from "react";

import Welcome from "./Welcome.jsx";
import Dashboard from "./Dashboard.jsx";

import FlowCanvas from "./flow/FlowCanvas.jsx";
import { useFlowStore } from "./flow/useFlowStore.js";

import NodeForm from "./panels/NodeForm.jsx";
import RunTesting from "./panels/RunTesting.jsx";
import AiGuide from "./panels/AiGuide.jsx";
import ExportImport from "./panels/ExportImport.jsx";
import TemplatesPanel from "./panels/TemplatesPanel.jsx";
import AiChatbot from "./panels/AiChatbot.jsx";

export default function MyApp() {
  const { loadInitial, loadSaved } = useFlowStore();

  const [stage, setStage] = useState("welcome");  
  // stages: welcome → dashboard → builder

  useEffect(() => {
    if (stage === "builder") {
      loadSaved(); // if exists
    }
  }, [stage]);

  const dragStart = (e, type) => {
    e.dataTransfer.setData("nodeType", type);
  };

  /* -----------------------
      SCREENS HANDLING
  ------------------------*/
  if (stage === "welcome") {
    return <Welcome go={() => setStage("dashboard")} />;
  }

  if (stage === "dashboard") {
    return (
      <Dashboard
        continueFlow={() => setStage("builder")}
        newFlow={() => {
          loadInitial();
          setStage("builder");
        }}
      />
    );
  }

  /* -----------------------
      MAIN WORKFLOW BUILDER
  ------------------------*/
  return (
    <>
      <div className="mainArea">

        {/* Sidebar */}
        <div className="sideBar">
          <h3>Nodes</h3>
          <div draggable onDragStart={(e)=>dragStart(e,"taskBox")}>Task Node</div>
          <div draggable onDragStart={(e)=>dragStart(e,"approveBox")}>Approval Node</div>
          <div draggable onDragStart={(e)=>dragStart(e,"autoBox")}>Automated Step</div>
          <div draggable onDragStart={(e)=>dragStart(e,"endBox")}>End Node</div>
          <div draggable onDragStart={(e)=>dragStart(e,"conditionBox")}>Condition Node</div>
          <div draggable onDragStart={(e)=>dragStart(e,"emailNode")}>Email Automation</div>
          <div draggable onDragStart={(e)=>dragStart(e,"slackNode")}>Slack Message</div>
          <div draggable onDragStart={(e)=>dragStart(e,"apiNode")}>API Request</div>
        </div>

        {/* Canvas */}
        <FlowCanvas />

        {/* Right panel */}
        <div className="panelWrap">
          <NodeForm />
          <RunTesting />
          <TemplatesPanel />
          <AiGuide />
          <ExportImport />
        </div>

      </div>

      {/* Floating Chatbot */}
      <AiChatbot />
    </>
  );
}
