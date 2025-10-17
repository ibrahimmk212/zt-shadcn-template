import React from "react";
import { useUserStore } from "../../store/userStore";

export default function Dashboard() {
  const { logout } = useUserStore();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p>Welcome to your admin dashboard overview.</p>
      <button
        onClick={logout}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
