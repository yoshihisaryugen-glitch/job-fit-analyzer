import json
import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

SYSTEM_PROMPT = "「求人の特徴」「必要な経験」「この求人で経験できること」別に分析をする"

SECTIONS = ("求人の特徴", "必要な経験", "この求人で経験できること")


def _normalize_items(value: object) -> list[str]:
    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]
    if isinstance(value, str) and value.strip():
        return [value.strip()]
    return []


def analyze_job_posting(job_text: str) -> dict[str, list[str]]:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise RuntimeError("OPENAI_API_KEY が設定されていません。")

    model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
    client = OpenAI(api_key=api_key)

    response = client.chat.completions.create(
        model=model,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {
                "role": "user",
                "content": (
                    "以下の求人情報を分析し、JSON形式で返してください。"
                    "キーは「求人の特徴」「必要な経験」「この求人で経験できること」"
                    "の3つとし、各キーの値は箇条書き用の文字列配列にしてください。\n\n"
                    f"{job_text}"
                ),
            },
        ],
    )

    content = response.choices[0].message.content
    if not content:
        raise RuntimeError("OpenAI API から応答がありませんでした。")

    parsed = json.loads(content)
    return {
        section: _normalize_items(parsed.get(section, []))
        for section in SECTIONS
    }
