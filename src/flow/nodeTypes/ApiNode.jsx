import React from "react";
import { Handle, Position } from "reactflow";

export default function ApiNode({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor: "#ff914d" }}>
      <div style={{ fontSize: 12, marginBottom: 4 }}>
        🌐 <b>API Request</b>
      </div>
      <div>Method: {data.method || "GET"}</div>
      <div>URL: {data.url || "no-url"}</div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
