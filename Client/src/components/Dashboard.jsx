import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await axios.get("http://localhost:5000/api/topics");
    setData(res.data);
  };

  useEffect(() => { load(); }, []);

  const addProject = async (id) => {
    const link = prompt("Enter GitHub link");

    if (!link) return;

    await axios.put(`http://localhost:5000/api/topics/${id}/project`, {
      link
    });

    load();
  };

  const toggle = async (id) => {
    await axios.put(`http://localhost:5000/api/topics/${id}/toggle`);
    load();
  };

  return (
    <div className="p-4">
      <h2 className="font-bold mb-3">Dashboard</h2>

      <table className="w-full border">
        <thead>
          <tr className="border">
            <th>✔</th>
            <th>Topic</th>
            <th>Hrs</th>
            <th>P1</th>
            <th>P2</th>
            <th>P3</th>
            <th>P4</th>
            <th>P5</th>
          </tr>
        </thead>

        <tbody>
          {data.map(t => (
            <tr key={t._id} className="border text-center">

              <td>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggle(t._id)}
                />
              </td>

              <td>{t.name}</td>
              <td>{t.hrs}</td>

              {[0,1,2,3,4].map(i => (
                <td key={i}>
                  {t.projects[i] ? (
                    <a href={t.projects[i]} target="_blank">🔗</a>
                  ) : (
                    <button
                      onClick={() => addProject(t._id)}
                      className="text-blue-500"
                    >
                      +
                    </button>
                  )}
                </td>
              ))}

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}