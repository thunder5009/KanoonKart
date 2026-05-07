from pydantic import BaseModel, EmailStr


class SolutionItem(BaseModel):
    id: str
    title: str
    description: str
    icon: str


class DemoRequest(BaseModel):
    name: str
    email: EmailStr
    firm_name: str
    message: str | None = None


class JudgmentUpload(BaseModel):
    filename: str
    content_type: str
    is_scanned: bool = False
    extracted_text: str | None = None


class JudgmentAnalysis(BaseModel):
    case_title: str
    parties: list[str]
    verdict: str
    relevant_acts: list[str]
    summary: str
    action_items: list[str]
    confidence_score: float


class JudgmentUploadResponse(BaseModel):
    upload: JudgmentUpload
    analysis: JudgmentAnalysis
