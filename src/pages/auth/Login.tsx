import { useState } from "react";
import { useUserStore } from "../../store/userStore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // use for testing only

  const handleLogin = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    // Mock login logic
    const mockToken = "mock-jwt-token";
    // set user store
    useUserStore.getState().setToken(mockToken);
    useUserStore.getState().setUser({
      id: "1",
      name: "Ibrahim Musa",
      email,
      role, // set role from input
    });

    // navigate to dashboard or home page
    if (role === "admin") {
      window.alert("Logged in as admin, redirecting to admin dashboard");
      window.location.href = "/admin";
    } else {
      window.location.href = "/";
    }
  };

  return (
    <div className=" flex flex-col h-screen items-center justify-center bg-gray-50">
      <h5 className="text-center text-2xl font-bold mb-4">Email: {email}</h5>
      <h5 className="text-center text-2xl font-bold mb-4">
        {" "}
        Password: {password}
      </h5>
      <h5 className="text-center text-2xl font-bold mb-4">Role: {role}</h5>
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-lg shadow-md w-80"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">Login</h2>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="border p-2 w-full mb-4 rounded"
        />
        {/* Role selector for testing purposes */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2 w-full mb-4 rounded"
        >
          <option value="">Select Role</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}
