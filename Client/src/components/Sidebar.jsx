export default function Sidebar({ setPage }) {
  return (
    <div className="w-60 h-screen bg-gray-800 text-white p-4">
      <h2 className="text-lg font-bold mb-4">Side bar</h2>

      <p onClick={() => setPage("dashboard")} className="cursor-pointer mb-2">
        Dashboard
      </p>

      <p onClick={() => setPage("add")} className="cursor-pointer mb-2">
        Add Topic
      </p>

      <p onClick={() => setPage("complete")} className="cursor-pointer">
        Complete
      </p>
    </div>
  );
}