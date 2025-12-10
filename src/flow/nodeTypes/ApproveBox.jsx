import React from "react";
import { Handle, Position } from "reactflow";

export default function ApproveBox({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor:"#f78166" }}>
      <b>{data.title}</b>
      <div>Role: {data.role}</div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
