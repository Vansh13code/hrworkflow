import React from "react";
import { Handle, Position } from "reactflow";

export default function StartBox({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor:"#3fb950" }}>
      <b>Start</b>
      <div>{data.title}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
