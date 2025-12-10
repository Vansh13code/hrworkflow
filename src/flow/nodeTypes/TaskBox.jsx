import React from "react";
import { Handle, Position } from "reactflow";

export default function TaskBox({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor:"#58a6ff" }}>
      <b>{data.title}</b>
      {data.person && <div>For: {data.person}</div>}
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
