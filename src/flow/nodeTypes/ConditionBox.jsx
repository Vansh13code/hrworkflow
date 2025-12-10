import React from "react";
import { Handle, Position } from "reactflow";

export default function ConditionBox({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor: "#f5c842" }}>
      <b>Condition</b>
      <div>{data.condition || "No condition set"}</div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} id="true" />
      <Handle type="source" position={Position.Bottom} id="false" />
    </div>
  );
}
