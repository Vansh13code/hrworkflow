import React, { useCallback, useRef } from "react";
import ReactFlow, { addEdge } from "reactflow";
import "reactflow/dist/style.css";

import StartBox from "./nodeTypes/StartBox.jsx";
import TaskBox from "./nodeTypes/TaskBox.jsx";
import ApproveBox from "./nodeTypes/ApproveBox.jsx";
import AutoBox from "./nodeTypes/AutoBox.jsx";
import EndBox from "./nodeTypes/EndBox.jsx";
import ConditionBox from "./nodeTypes/ConditionBox.jsx";
import EmailNode from "./nodeTypes/EmailNode.jsx";
import SlackNode from "./nodeTypes/SlackNode.jsx";
import ApiNode from "./nodeTypes/ApiNode.jsx";


import { useFlowStore } from "./useFlowStore.js";


const mapNodes = {
  startBox: StartBox,
  taskBox: TaskBox,
  approveBox: ApproveBox,
  autoBox: AutoBox,
  endBox: EndBox,
  conditionBox: ConditionBox,

  emailNode: EmailNode,
  slackNode: SlackNode,
  apiNode: ApiNode
};
export default function FlowCanvas() {
  const { nodes, edges, setEdges, pickNode, addNewNode } = useFlowStore();
  const wrap = useRef(null);

  const onConnect = useCallback(
    (con) => setEdges(addEdge(con, edges)),
    [edges]
  );

  const dropHandler = (e) => {
    e.preventDefault();
    const t = e.dataTransfer.getData("nodeType");
    const rect = wrap.current.getBoundingClientRect();
    addNewNode(t, { x:e.clientX-rect.left, y:e.clientY-rect.top });
  };

  return (
    <div className="canvasWrap" ref={wrap}
      onDragOver={(e)=>e.preventDefault()}
      onDrop={dropHandler}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={mapNodes}
        onConnect={onConnect}
        onNodeClick={(evt,node)=>pickNode(node.id)}
      />
    </div>
  );
}
