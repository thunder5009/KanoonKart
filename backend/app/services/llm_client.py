import json
import re

import httpx

from ..core.config import settings
from .typing import LlmSummary

GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODEL = "llama-3.3-70b-versatile"

SYSTEM_PROMPT = """You are a legal AI assistant specializing in Indian law.
Given extracted text from a legal judgment, produce a structured JSON analysis with these fields:
- case_title (string): the title / heading of the case
- parties (list of strings): the names of all parties involved
- verdict (string): a concise one-line verdict
- relevant_acts (list of strings): statutes, acts and sections cited
- summary (string): a clear 3-5 sentence summary of the judgment
- action_items (list of strings): recommended next steps for the reader
- confidence_score (float 0-1): your confidence in the accuracy of this analysis

Return ONLY valid JSON, no markdown fences, no extra text."""


def _parse_llm_json(raw: str) -> dict:
    """Best-effort extraction of JSON from the LLM response."""
    raw = raw.strip()
    # Strip markdown code fences if present
    if raw.startswith("```"):
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)
    return json.loads(raw)


def summarize_judgment(text: str) -> LlmSummary:
    if not settings.groq_api_key:
        return {
            "case_title": "Sample Case Title",
            "parties": ["Petitioner", "Respondent"],
            "verdict": "Summary verdict placeholder.",
            "relevant_acts": ["Sample Act, Section 1"],
            "summary": text[:500] or "Awaiting extracted judgment text.",
            "action_items": ["Review judgment", "Log next hearing date"],
            "confidence_score": 0.62,
        }

    # Truncate very long texts to stay within token limits
    truncated = text[:12000] if len(text) > 12000 else text

    try:
        response = httpx.post(
            GROQ_API_URL,
            headers={
                "Authorization": f"Bearer {settings.groq_api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": GROQ_MODEL,
                "messages": [
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {
                        "role": "user",
                        "content": f"Analyze this judgment:\n\n{truncated}",
                    },
                ],
                "temperature": 0.2,
                "max_tokens": 2048,
            },
            timeout=60.0,
        )
        response.raise_for_status()
        data = response.json()
        content = data["choices"][0]["message"]["content"]
        parsed = _parse_llm_json(content)

        return LlmSummary(
            case_title=parsed.get("case_title", "Unknown"),
            parties=parsed.get("parties", []),
            verdict=parsed.get("verdict", ""),
            relevant_acts=parsed.get("relevant_acts", []),
            summary=parsed.get("summary", ""),
            action_items=parsed.get("action_items", []),
            confidence_score=float(parsed.get("confidence_score", 0.0)),
        )

    except Exception as exc:
        return {
            "case_title": "Analysis Error",
            "parties": [],
            "verdict": f"Groq API error: {exc}",
            "relevant_acts": [],
            "summary": text[:500] or "Error during analysis.",
            "action_items": ["Retry analysis", "Check API key"],
            "confidence_score": 0.0,
        }
