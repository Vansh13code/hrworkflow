import React from "react";
import { Handle, Position } from "reactflow";

export default function AutoBox({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor:"#c778dd" }}>
      <b>{data.title}</b>
      <div>Action: {data.action || "None"}</div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
