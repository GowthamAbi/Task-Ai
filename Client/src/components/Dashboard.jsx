import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", hrs: "" });

  const load = async () => {
    const res = await axios.get("http://localhost:5000/api/topics");
    setData(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const addProject = async (id) => {
    const link = prompt("Enter GitHub link");
    if (!link) return;

    await axios.put(`http://localhost:5000/api/topics/${id}/project`, { link });
    load();
  };

  const toggle = async (topic) => {
    if (topic.projects.filter(p => p).length < 5) {
      alert("Complete all 5 projects first!");
      return;
    }

    await axios.put(`http://localhost:5000/api/topics/${topic._id}/toggle`);
    load();
  };

  // ✏️ Start Edit
  const startEdit = (t) => {
    setEditId(t._id);
    setForm({ name: t.name, hrs: t.hrs });
  };

  // 💾 Save Edit
  const saveEdit = async () => {
    await axios.put(`http://localhost:5000/api/topics/${editId}`, form);
    setEditId(null);
    load();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">📊 Dashboard</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((t) => {
          const completedProjects = t.projects.filter(p => p).length;

          return (
            <div key={t._id} className="bg-white p-5 rounded-2xl shadow">
              
              {/* Header */}
              {editId === t._id ? (
                <div className="mb-3">
                  <input
                    className="border p-2 w-full mb-2 rounded"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                  />
                  <input
                    className="border p-2 w-full rounded"
                    value={form.hrs}
                    onChange={(e) =>
                      setForm({ ...form, hrs: e.target.value })
                    }
                  />
                </div>
              ) : (
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold">{t.name}</h3>

                  <button
                    onClick={() => startEdit(t)}
                    className="text-sm text-blue-500"
                  >
                    ✏️ Edit
                  </button>
                </div>
              )}

              {/* Hours */}
              <p className="text-sm text-gray-500 mb-2">
                ⏱ {t.hrs} hrs
              </p>

              {/* Progress */}
              <p className="text-xs mb-2">
                Projects: {completedProjects}/5
              </p>

              {/* Projects */}
              <div className="grid grid-cols-5 gap-2 mb-3">
                {[0,1,2,3,4].map(i => (
                  <div key={i}>
                    {t.projects[i] ? (
                      <a href={t.projects[i]} target="_blank">🔗</a>
                    ) : (
                      <button
                        onClick={() => addProject(t._id)}
                        className="bg-blue-100 px-2 rounded"
                      >
                        +
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Edit Buttons */}
              {editId === t._id ? (
                <div className="flex gap-2">
                  <button
                    onClick={saveEdit}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => setEditId(null)}
                    className="bg-gray-400 text-white px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => toggle(t)}
                  className="w-full mt-2 bg-black text-white py-2 rounded"
                >
                  {t.completed ? "✔ Completed" : "Mark Complete"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}