import React from "react";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold mb-4 text-red-600">Access Denied 🚫</h2>
      <p className="mb-4">You don’t have permission to view this page.</p>
      <Link to="/" className="text-blue-600 underline">
        Go Back Home
      </Link>
    </div>
  );
}
