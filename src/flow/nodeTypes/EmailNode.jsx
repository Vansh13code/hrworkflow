import React from "react";
import { Handle, Position } from "reactflow";

export default function EmailNode({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor: "#4ba3ff" }}>
      <div style={{ fontSize: 12, marginBottom: 4 }}>
        📧 <b>Email Automation</b>
      </div>
      <div>To: {data.to || "not set"}</div>
      <div>Subject: {data.subject || "no subject"}</div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
