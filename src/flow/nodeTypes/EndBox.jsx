import React from "react";
import { Handle, Position } from "reactflow";

export default function EndBox({ data }) {
  return (
    <div className="nodeBox" style={{ borderColor:"#ff7b72" }}>
      <b>End</b>
      <div>{data.msg}</div>
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
