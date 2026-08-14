from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.analyzer import analyze_job_posting

app = FastAPI(title="Job Fit Analyzer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    job_text: str = Field(min_length=1)


class AnalyzeResponse(BaseModel):
    results: dict[str, list[str]]


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze(request: AnalyzeRequest) -> AnalyzeResponse:
    job_text = request.job_text.strip()
    if not job_text:
        raise HTTPException(status_code=400, detail="求人情報を入力してください。")

    try:
        results = analyze_job_posting(job_text)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    return AnalyzeResponse(results=results)
