import React from "react";
import { Handle, Position } from "reactflow";

export default function SlackNode({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor: "#36c5f0" }}>
      <div style={{ fontSize: 12, marginBottom: 4 }}>
        💬 <b>Slack Message</b>
      </div>
      <div>Channel: {data.channel || "not set"}</div>
      <div>Msg: {data.message || "no message"}</div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
