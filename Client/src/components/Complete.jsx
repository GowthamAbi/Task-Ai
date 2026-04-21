import { useEffect, useState } from "react";
import axios from "axios";

export default function Complete() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/topics")
      .then(res => {
        setData(res.data.filter(t => t.completed));
      });
  }, []);

  return (
    <div className="p-4">
      <h2 className="font-bold mb-3">Completed Topics</h2>

      {data.map(t => (
        <div key={t._id} className="p-3 bg-green-100 mb-2">
          {t.name} ✅
        </div>
      ))}
    </div>
  );
}