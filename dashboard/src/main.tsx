// dashboard/src/main.tsx
import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return <div style={{ padding: 20 }}>StreamForge Dashboard (placeholder)</div>;
}

const root = document.createElement("div");
document.body.appendChild(root);
createRoot(root).render(<App />);
