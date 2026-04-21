import { useState } from "react";
import axios from "axios";

export default function AddTopic() {
  const [name, setName] = useState("");
  const [hrs, setHrs] = useState("");

  const add = async () => {
    await axios.post("http://localhost:5000/api/topics", {
      name,
      hrs
    });

    setName("");
    setHrs("");
    alert("Added");
  };

  return (
    <div className="p-4">
      <h2 className="font-bold mb-3">Add Topics</h2>

      <input
        placeholder="Topic"
        className="border p-2 mr-2"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Hrs"
        className="border p-2 mr-2"
        value={hrs}
        onChange={e => setHrs(e.target.value)}
      />

      <button onClick={add} className="bg-blue-500 text-white px-3 py-2">
        Add
      </button>
    </div>
  );
}