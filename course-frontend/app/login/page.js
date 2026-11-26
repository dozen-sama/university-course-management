"use client"; // useState, onSubmit zereg interactive zuil tul client component

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { login } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useUser();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); // form-iin anhdagch "huudas dahin achaalah" uildliig zogsoono
    setError("");
    setLoading(true);
    try {
      const data = await login(username, password); // amjilttai bol token localStorage-d hadgalagdana
      setUser({ username: data.user.username, role: data.user.role }); // context-d hereglegchiig hadgalna
      router.push("/dashboard");
    } catch (err) {
      setError(err.message); // jishee n "Invalid username or password"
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
