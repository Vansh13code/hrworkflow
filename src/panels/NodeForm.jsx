import React from "react";
import { useFlowStore } from "../flow/useFlowStore.js";

export default function NodeForm() {
  const { pickedNode, nodes, updateNode } = useFlowStore();
  const node = nodes.find((n) => n.id === pickedNode);

  if (!node) return <div>No node selected</div>;

  const d = node.data;
  const change = (k, v) => updateNode(node.id, { [k]: v });

  return (
    <div>
      <h3>Node Edit</h3>
      <div style={{ fontSize: 12 }}>ID: {node.id}</div>

      {/* TASK NODE */}
      {node.type === "taskBox" && (
        <>
          <label>Title</label>
          <input
            className="input"
            value={d.title}
            onChange={(e) => change("title", e.target.value)}
          />

          <label>Person</label>
          <input
            className="input"
            value={d.person}
            onChange={(e) => change("person", e.target.value)}
          />

          <label>Description</label>
          <textarea
            className="input"
            value={d.desc}
            onChange={(e) => change("desc", e.target.value)}
          />
        </>
      )}

      {/* APPROVAL NODE */}
      {node.type === "approveBox" && (
        <>
          <label>Title</label>
          <input
            className="input"
            value={d.title}
            onChange={(e) => change("title", e.target.value)}
          />

          <label>Role</label>
          <input
            className="input"
            value={d.role}
            onChange={(e) => change("role", e.target.value)}
          />
        </>
      )}

      {/* AUTOMATION NODE (simple) */}
      {node.type === "autoBox" && (
        <>
          <label>Title</label>
          <input
            className="input"
            value={d.title}
            onChange={(e) => change("title", e.target.value)}
          />

          <label>Action Name</label>
          <input
            className="input"
            value={d.action}
            onChange={(e) => change("action", e.target.value)}
          />
        </>
      )}

      {/* END NODE */}
      {node.type === "endBox" && (
        <>
          <label>Message</label>
          <input
            className="input"
            value={d.msg}
            onChange={(e) => change("msg", e.target.value)}
          />
        </>
      )}

      {/* CONDITION NODE */}
      {node.type === "conditionBox" && (
        <>
          <label>Condition</label>
          <input
            className="input"
            value={d.condition}
            onChange={(e) => change("condition", e.target.value)}
          />
        </>
      )}

      {/* EMAIL AUTOMATION NODE */}
      {node.type === "emailNode" && (
        <>
          <label>Email To</label>
          <input
            className="input"
            value={d.to}
            onChange={(e) => change("to", e.target.value)}
          />

          <label>Subject</label>
          <input
            className="input"
            value={d.subject}
            onChange={(e) => change("subject", e.target.value)}
          />
        </>
      )}

      {/* SLACK AUTOMATION NODE */}
      {node.type === "slackNode" && (
        <>
          <label>Channel</label>
          <input
            className="input"
            value={d.channel}
            onChange={(e) => change("channel", e.target.value)}
          />

          <label>Message</label>
          <textarea
            className="input"
            value={d.message}
            onChange={(e) => change("message", e.target.value)}
          />
        </>
      )}

      {/* API REQUEST NODE */}
      {node.type === "apiNode" && (
        <>
          <label>Method</label>
          <input
            className="input"
            value={d.method}
            onChange={(e) => change("method", e.target.value)}
          />

          <label>URL</label>
          <input
            className="input"
            value={d.url}
            onChange={(e) => change("url", e.target.value)}
          />
        </>
      )}
    </div>
  );
}
