"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  RESULTS_STORAGE_KEY,
  analyzeJobPosting,
} from "@/lib/api";

export default function HomePage() {
  const router = useRouter();
  const [jobText, setJobText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmed = jobText.trim();
    if (!trimmed) {
      setError("求人情報を入力してください。");
      return;
    }

    setIsLoading(true);

    try {
      const results = await analyzeJobPosting(trimmed);
      sessionStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(results));
      router.push("/result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "分析中にエラーが発生しました。");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="container">
      <h1>求人情報を書き込んでください</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <textarea
          className="job-input"
          value={jobText}
          onChange={(event) => setJobText(event.target.value)}
          placeholder="求人情報をここに貼り付けてください"
          disabled={isLoading}
        />
        <button type="submit" className="analyze-button" disabled={isLoading}>
          {isLoading ? "分析中..." : "分析をする"}
        </button>
      </form>
    </main>
  );
}
