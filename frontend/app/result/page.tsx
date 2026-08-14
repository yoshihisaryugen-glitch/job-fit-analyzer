"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AnalysisResults,
  RESULTS_STORAGE_KEY,
  SECTIONS,
} from "@/lib/api";

export default function ResultPage() {
  const router = useRouter();
  const [results, setResults] = useState<AnalysisResults | null>(null);

  useEffect(() => {
    document.title = "分析結果";

    const stored = sessionStorage.getItem(RESULTS_STORAGE_KEY);
    if (!stored) {
      router.replace("/");
      return;
    }

    try {
      setResults(JSON.parse(stored) as AnalysisResults);
    } catch {
      router.replace("/");
    }
  }, [router]);

  if (!results) {
    return null;
  }

  return (
    <main className="container">
      <h1>分析結果</h1>

      {SECTIONS.map((section) => {
        const items = results[section] ?? [];

        return (
          <section key={section} className="result-section">
            <h2>{section}</h2>
            {items.length > 0 ? (
              <ul>
                {items.map((item, index) => (
                  <li key={`${section}-${index}`}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="empty">該当する情報がありませんでした。</p>
            )}
          </section>
        );
      })}

      <Link href="/" className="back-link">
        もう一度分析する
      </Link>
    </main>
  );
}
