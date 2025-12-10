DEPLOYED PROJECT LINK: https://hrworkflowbyvansh.netlify.app/ 
CLICK NEW WORKFLOW

# HR Workflow Automation Builder (React + React Flow)

Author: **Vansh Batra**

A visual HR workflow automation tool built with **React**, **Vite**, and **React Flow**.  
It lets users design and simulate HR workflows using a drag-and-drop canvas with custom nodes, AI helpers, and rich animations.

---

## 1. Features vs Requirements

**1. React application (Vite)**  
- The project is scaffolded with Vite + React.

**2. React Flow canvas with multiple custom nodes**  
- Custom React Flow node types:
  - `startBox` – Start node  
  - `taskBox` – Human task node  
  - `approveBox` – Manager/role approvals  
  - `autoBox` – Generic automation step  
  - `conditionBox` – Branching condition  
  - `emailNode` – Email automation  
  - `slackNode` – Slack message automation  
  - `apiNode` – External API call  
  - `endBox` – End of workflow

**3. Node configuration/editing forms**  
- Each node type has editable fields via `NodeForm.jsx`:
  - Task: title, person, description  
  - Approval: title, role  
  - Auto: title, action  
  - Condition: condition expression (e.g. `days > 3`)  
  - Email: `to`, `subject`  
  - Slack: `channel`, `message`  
  - API: `method`, `url`  
  - End: message

**4. Mock API integration**  
- `src/api/fakeServer.js` exports `runWorkflowApi(flow)`, a Promise-based mock API.  
- Simulates backend validation & execution:
  - Checks start/end nodes
  - Detects dead-end nodes
  - Returns a list of textual steps and/or errors  
- The `RunTesting` panel calls this mock API before running visual animations.

**5. Workflow Test / Sandbox panel**  
- Implemented in `src/panels/RunTesting.jsx`.  
- When user clicks **Run Workflow**:
  1. Calls the mock API with the current `{ nodes, edges }`.
  2. Displays a textual summary (or validation errors) in the log.
  3. Animates the workflow on the React Flow canvas:
     - Spotlight on active node  
     - Node bounce + glow  
     - Gradient animated edges with tracer dot  
     - Dimmed background  
     - Progress bar at top
     
## 2. Architecture Overview

### 2.1 High-level

 The app is a **single-page React application** structured into:

- **Canvas / Flow Layer** – React Flow + custom nodes  
- **State Layer** – Zustand store (`useFlowStore.js`)  
- **Panels** – Side panels for editing, testing, templates, AI guidance  
- **Shell UI** – Welcome, Dashboard, Builder layout, header, chatbot

There is **no backend server**; everything runs in the browser using React + localStorage + mock API.

---

### 2.2 Main Components

#### `src/MyApp.jsx`
- Root application component.
- Controls three UI stages:
  - `welcome` → animated welcome screen  
  - `dashboard` → shows “Continue workflow” / “New workflow” options  
  - `builder` → main workflow editor  
- Renders:
  - Header with **Home** + **Theme toggle**
  - Left sidebar (node palette)
  - Center canvas (`FlowCanvas`)
  - Right panel (NodeForm, RunTesting, Templates, AI Guide, Export/Import)
  - Floating AI Chatbot

#### `src/flow/FlowCanvas.jsx`
- Wraps `ReactFlow` with:
  - `nodes`, `edges` from Zustand store
  - `nodeTypes` map for all custom components
  - Drag & drop support (creating new nodes from sidebar)
  - `onConnect` to handle edge creation

#### `src/flow/useFlowStore.js`
Zustand store responsible for:

- `nodes`, `edges`, `pickedNode`, `runLog`, `aiOutput`
- `loadInitial()` – create a simple Start → End workflow
- `loadSaved()` – load from `localStorage` (client-side only)
- `addNewNode(type, position)` – create node with default `data` per type
- `updateNode(id, newData)` – immutable node updates
- `setEdges(edges)` – update edges (called by ReactFlow)
- `logRun(list)` – store textual run logs for sandbox panel
- `aiSet(messages)` – used by simple AI helper panel
- `loadTemplate(name)` – load sample workflows:
  - `onboarding`, `leave`, `exit`

> Design choice: Zustand is used instead of Redux to keep the store lightweight and easy to reason about in a small project.

#### Custom Node Components (`src/flow/nodeTypes/*.jsx`)
Each node type is a small React component using React Flow `Handle` components:

- `StartBox.jsx`, `EndBox.jsx`
- `TaskBox.jsx`, `ApproveBox.jsx`, `AutoBox.jsx`
- `ConditionBox.jsx`
- `EmailNode.jsx`, `SlackNode.jsx`, `ApiNode.jsx`

They share a common base style and display key `data` fields.

---

### 2.3 Panels

- `NodeForm.jsx` – Node configuration form, switches UI based on `node.type`.
- `RunTesting.jsx` – Sandbox panel:
  - Calls `runWorkflowApi`
  - Updates `runLog`
  - Runs animated visualization
- `TemplatesPanel.jsx` – Quick HR templates for onboarding / leave / exit flows.
- `AiGuide.jsx` – Small “AI-style” helper that auto-fills missing titles/persons/actions.
- `ExportImport.jsx` – Export workflow as JSON (download) and can be extended to import later.
- `AiChatbot.jsx` – Floating chatbot-like panel (front-end only; fake responses).

---

## 3. Design Choices

1. **React Flow for canvas**
   - Gives built-in zoom/pan, edge routing, and node handles.
   - Easily extended with custom nodes.

2. **Zustand store instead of Redux or Context**
   - Minimal boilerplate.
   - Easy to read in a coding exercise.
   - Keeps ReactFlow props thin (`nodes`, `edges`, callbacks).

3. **LocalStorage instead of backend persistence**
   - Requirement explicitly says “No backend persistence required”.
   - Enough to demonstrate saving & continuing workflows without server.

4. **Mock API instead of real network**
   - `runWorkflowApi` mimics a backend service:
     - Uses a Promise
     - Validates structure
     - Returns steps + errors
   - Keeps project fully self-contained and easy to run.

5. **Animated Workflow Runner**
   - Strong visual feedback for testing.
   - Demonstrates front-end mastery beyond CRUD (animations, SVG, DOM overlays).

6. **HR-centric templates**
   - Onboarding, leave, and exit processes are realistic HR workflows.
   - Shows understanding of business context, not just generic diagrams.

---
 4. Assumptions

- A single workflow is edited at a time (no multi-flow management).
- Validation is structural only (not business rule accurate).
- Condition nodes (`conditionBox`) don’t evaluate real expressions, they’re displayed and logged.
- All automation nodes (Email/Slack/API) are *simulated only*; no external network calls are made.
- AI helper & chatbot are purely front-end logic (no real ML model calls).

---

## 5. How to Run Locally
npm install
npm run dev
npm install
Then open:
http://localhost:5173

# Start dev server
npm run dev
