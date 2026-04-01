import React from "react";
import "./App.css";   // 👈 THIS WAS MISSING
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div>
      <Dashboard />
    </div>
  );
}

export default App;