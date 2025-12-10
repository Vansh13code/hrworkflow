export function runWorkflowApi(flow) {
  const { nodes = [], edges = [] } = flow || {};

  return new Promise((resolve) => {
    setTimeout(() => {
      const steps = [];
      const errors = [];

      if (!nodes.length) {
        errors.push("No nodes in workflow.");
        return resolve({ steps, errors });
      }

      const start = nodes.find((n) => n.type === "startBox");
      if (!start) errors.push("Start node missing.");
      const end = nodes.find((n) => n.type === "endBox");
      if (!end) errors.push("End node missing.");

      // Check for dead-end nodes (no outgoing edges)
      nodes.forEach((n) => {
        if (n.type === "endBox") return;
        const out = edges.filter((e) => e.source === n.id);
        if (!out.length) {
          errors.push(`Node "${n.id}" has no outgoing edge.`);
        }
      });

      if (errors.length) {
        return resolve({ steps, errors });
      }

      // Simple descriptive steps for log panel
      nodes.forEach((n) => {
        switch (n.type) {
          case "startBox":
            steps.push("Start flow.");
            break;
          case "taskBox":
            steps.push(
              `Task: ${n.data.title || "Task"} (person: ${
                n.data.person || "unassigned"
              })`
            );
            break;
          case "approveBox":
            steps.push(
              `Approval: ${n.data.title || "Approval"} (role: ${
                n.data.role || "not-set"
              })`
            );
            break;
          case "emailNode":
            steps.push(
              `Email → ${n.data.to || "unknown"} (subject: ${
                n.data.subject || "no-subject"
              })`
            );
            break;
          case "slackNode":
            steps.push(
              `Slack → channel ${n.data.channel || "unknown"} (msg: ${
                n.data.message || "no-message"
              })`
            );
            break;
          case "apiNode":
            steps.push(
              `API → [${n.data.method || "GET"}] ${
                n.data.url || "no-url"
              }`
            );
            break;
          case "conditionBox":
            steps.push(
              `Condition: ${n.data.condition || "no-condition"}`
            );
            break;
          case "endBox":
            steps.push(`End: ${n.data.msg || "Finished"}.`);
            break;
          default:
            break;
        }
      });

      resolve({ steps, errors });
    }, 400); // mock network latency
  });
}