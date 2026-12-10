"use client";
import { useState } from "react";
import { apiFetch } from "@/lib/api";

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setAnswer("");
    setLoading(true);
    try {
      const data = await apiFetch("/ai/ask", { method: "POST", body: { question } });
      setAnswer(data.answer);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h1>AI туслах</h1>
      <form className="card" onSubmit={handleSubmit}>
        <textarea
          rows={4}
          maxLength={2000}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Асуултаа бичнэ үү"
        />
        <button disabled={loading}>{loading ? "Хариулж байна..." : "Асуух"}</button>
      </form>
      {error && <p className="error">{error}</p>}
      {answer && <div className="card">{answer}</div>}
      <p>⚠️ AI-ийн хариулт алдаатай байж болно. Чухал мэдээллийг шалгана уу.</p>
    </>
  );
}