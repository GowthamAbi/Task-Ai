import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AddTopic from "./components/AddTopic";
import Complete from "./components/Complete";

export default function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex">
      <Sidebar setPage={setPage} />

      <div className="flex-1">
        {page === "dashboard" && <Dashboard />}
        {page === "add" && <AddTopic />}
        {page === "complete" && <Complete />}
      </div>
    </div>
  );
}