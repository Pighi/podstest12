import React, { useState } from "react";
import axios from "axios";

const backendURL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${backendURL}/api/auth/login`, { email, password });
      onLogin(res.data.token, res.data.user);
    } catch (err) {
      setErr(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4 text-green-800">Login</h2>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded"/>
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-2 border rounded"/>
        <button className="w-full bg-green-700 text-white p-2 rounded">Login</button>
      </form>
      <div className="text-sm mt-3 text-gray-600">
        Use admin: <b>iqbalnabi062@gmail.com</b> / <b>123456789</b> (seeded)
      </div>
    </div>
  );
}
