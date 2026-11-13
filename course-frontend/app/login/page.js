"use client"; // useState, onSubmit зэрэг интерактив зүйл тул Client Component

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); // form-ийн анхдагч "хуудас дахин ачаалах" үйлдлийг зогсооно
    setError("");
    setLoading(true);
    try {
      await login(username, password); // амжилттай бол token localStorage-д хадгалагдана
      router.push("/dashboard");
    } catch (err) {
      setError(err.message); // жишээ нь "Invalid username or password"
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h1>Нэвтрэх</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <label>
            Username
            <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Нэвтэрч байна..." : "Нэвтрэх"}
          </button>
        </form>
        <p className="muted">Туршилтын хэрэглэгч: admin / admin123, teacher1 / teacher123, student1 / student123</p>
      </div>
    </>
  );
}
