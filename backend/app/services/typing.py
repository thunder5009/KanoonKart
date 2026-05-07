from typing import TypedDict


class LlmSummary(TypedDict):
    case_title: str
    parties: list[str]
    verdict: str
    relevant_acts: list[str]
    summary: str
    action_items: list[str]
    confidence_score: float
