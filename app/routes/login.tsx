import { Form, useNavigate, useLocation } from "react-router";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const API_URL =
      (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env
        ?.VITE_API_URL ?? "http://localhost:5000";
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate(from);
    } else {
      alert(data.message);
    }
  }

  return (
    <div className="flex justify-center mt-20">
      <Form onSubmit={handleLogin} className="flex flex-col gap-4 w-96">
        <h1 className="text-3xl font-bold text-center">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-black text-white rounded p-3 hover:bg-gray-800">
          Login
        </button>
      </Form>
    </div>
  );
}
