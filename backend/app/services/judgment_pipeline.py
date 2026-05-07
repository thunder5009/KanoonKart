from ..schemas import JudgmentAnalysis
from .llm_client import summarize_judgment


def analyze_judgment(text: str) -> JudgmentAnalysis:
    summary = summarize_judgment(text)
    return JudgmentAnalysis(**summary)
