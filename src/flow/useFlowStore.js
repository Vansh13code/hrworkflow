import { create } from "zustand";
import { nanoid } from "nanoid";

export const useFlowStore = create((set, get) => ({

  //templetes automaticwali
  setNodesAndEdges: (nodes, edges) => set({ nodes, edges }),

  loadTemplate: (name) => {
    if (name === "onboarding") {
      const start = {
        id: "t-start",
        type: "startBox",
        position: { x: 50, y: 80 },
        data: { title: "New Hire Created" }
      };
      const task = {
        id: "t-task-docs",
        type: "taskBox",
        position: { x: 250, y: 80 },
        data: { title: "Collect Documents", person: "HR", desc: "PAN, Aadhar, Offer letter" }
      };
      const email = {
        id: "t-email",
        type: "emailNode",
        position: { x: 450, y: 80 },
        data: { to: "candidate@example.com", subject: "Welcome to Company" }
      };
      const end = {
        id: "t-end",
        type: "endBox",
        position: { x: 650, y: 80 },
        data: { msg: "Onboarding Completed" }
      };
      const edges = [
        { id: "e1", source: start.id, target: task.id },
        { id: "e2", source: task.id, target: email.id },
        { id: "e3", source: email.id, target: end.id }
      ];
      set({ nodes: [start, task, email, end], edges, pickedNode: start.id });
      return;
    }

    if (name === "leave") {
      const start = {
        id: "l-start",
        type: "startBox",
        position: { x: 50, y: 80 },
        data: { title: "Leave Request Submitted" }
      };
      const cond = {
        id: "l-cond",
        type: "conditionBox",
        position: { x: 260, y: 80 },
        data: { condition: "days > 3" }
      };
      const approveMgr = {
        id: "l-mgr",
        type: "approveBox",
        position: { x: 470, y: 40 },
        data: { title: "Manager Approval", role: "Manager" }
      };
      const approveLead = {
        id: "l-lead",
        type: "approveBox",
        position: { x: 470, y: 140 },
        data: { title: "Lead Approval", role: "Team Lead" }
      };
      const end = {
        id: "l-end",
        type: "endBox",
        position: { x: 680, y: 90 },
        data: { msg: "Leave Decision Sent" }
      };
      const edges = [
        { id: "l-e1", source: start.id, target: cond.id },
        { id: "l-e2", source: cond.id, target: approveMgr.id },
        { id: "l-e3", source: cond.id, target: approveLead.id },
        { id: "l-e4", source: approveMgr.id, target: end.id },
        { id: "l-e5", source: approveLead.id, target: end.id }
      ];
      set({ nodes: [start, cond, approveMgr, approveLead, end], edges, pickedNode: start.id });
      return;
    }

    if (name === "exit") {
      const start = {
        id: "e-start",
        type: "startBox",
        position: { x: 50, y: 80 },
        data: { title: "Resignation Submitted" }
      };
      const assetTask = {
        id: "e-assets",
        type: "taskBox",
        position: { x: 260, y: 40 },
        data: { title: "Collect Assets", person: "IT", desc: "Laptop, ID card" }
      };
      const financeTask = {
        id: "e-fin",
        type: "taskBox",
        position: { x: 260, y: 140 },
        data: { title: "Settle Dues", person: "Finance", desc: "F&F settlement" }
      };
      const apiRevoke = {
        id: "e-api",
        type: "apiNode",
        position: { x: 470, y: 90 },
        data: { method: "POST", url: "https://api.company.com/revoke-access" }
      };
      const end = {
        id: "e-end",
        type: "endBox",
        position: { x: 680, y: 90 },
        data: { msg: "Exit Completed" }
      };
      const edges = [
        { id: "e1", source: start.id, target: assetTask.id },
        { id: "e2", source: start.id, target: financeTask.id },
        { id: "e3", source: assetTask.id, target: apiRevoke.id },
        { id: "e4", source: financeTask.id, target: apiRevoke.id },
        { id: "e5", source: apiRevoke.id, target: end.id }
      ];
      set({ nodes: [start, assetTask, financeTask, apiRevoke, end], edges, pickedNode: start.id });
      return;
    }
  },

  //state ki values
  nodes: [],
  edges: [],
  pickedNode: null,
  runLog: [],
  aiOutput: [],

  
  loadInitial: () => {
    const startId = "start-" + nanoid(4);
    const endId = "end-" + nanoid(4);

    const st = {
      id: startId,
      type: "startBox",
      position: { x: 50, y: 120 },
      data: { title: "Start Here" }
    };

    const ed = {
      id: endId,
      type: "endBox",
      position: { x: 350, y: 120 },
      data: { msg: "Finish" }
    };

    const flow = {
      nodes: [st, ed],
      edges: [{ id: "e-" + startId + "-" + endId, source: startId, target: endId }],
      pickedNode: startId
    };

    set(flow);
    localStorage.setItem("flowData", JSON.stringify(flow));
  },


  addNewNode: (t, pos) => {
    const id = t + "-" + nanoid(4);

    let defaultData = {};
    if (t === "taskBox") {
      defaultData = { title: "Task", person: "", desc: "" };
    } else if (t === "approveBox") {
      defaultData = { title: "Approval", role: "Manager" };
    } else if (t === "autoBox") {
      defaultData = { title: "Auto Step", action: "", stuff: {} };
    } else if (t === "endBox") {
      defaultData = { msg: "Done" };
    }
    else if (t === "conditionBox") {
      defaultData = { condition: "x > 5 ?" };
    }
    else if (t === "emailNode") {
      defaultData = { to: "", subject: "" };
    }
    else if (t === "slackNode") {
      defaultData = { channel: "", message: "" };
    }
    else if (t === "apiNode") {
      defaultData = { method: "GET", url: "" };
    }
    else {
      defaultData = { title: "Start" };
    }

    set((old) => {
      const update = {
        nodes: [...old.nodes, { id, type: t, position: pos, data: defaultData }],
        pickedNode: id
      };
      localStorage.setItem("flowData", JSON.stringify(update));
      return update;
    });
  },

  /* -------------------------------
     UPDATE NODE
  --------------------------------*/
  updateNode: (id, newData) => {
    set((old) => {
      const update = {
        nodes: old.nodes.map((n) =>
          n.id === id ? { ...n, data: { ...n.data, ...newData } } : n
        )
      };
      localStorage.setItem("flowData", JSON.stringify({ ...old, ...update }));
      return update;
    });
  },

  pickNode: (id) => set({ pickedNode: id }),

  setEdges: (edges) => {
    set({ edges });
    localStorage.setItem("flowData", JSON.stringify(get()));
  },

  logRun: (list) => set({ runLog: list }),

  aiSet: (stuff) => set({ aiOutput: stuff }),

  getFlow: () => {
    const { nodes, edges } = get();
    return { nodes, edges };
  },
  loadSaved: () => {
    const data = localStorage.getItem("flowData");
    if (data) {
      const parsed = JSON.parse(data);
      set(parsed);
    }
  }

}));
