export const SECTIONS = [
  "求人の特徴",
  "必要な経験",
  "この求人で経験できること",
] as const;

export type SectionKey = (typeof SECTIONS)[number];

export type AnalysisResults = Record<SectionKey, string[]>;

export const RESULTS_STORAGE_KEY = "job-fit-analyzer-results";

export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8003";
}

export async function analyzeJobPosting(
  jobText: string,
): Promise<AnalysisResults> {
  const response = await fetch(`${getApiBaseUrl()}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ job_text: jobText }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      typeof data?.detail === "string"
        ? data.detail
        : "分析中にエラーが発生しました。";
    throw new Error(message);
  }

  return data.results as AnalysisResults;
}
