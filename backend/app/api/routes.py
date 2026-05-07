from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.orm import Session

from ..db import get_session
from ..models import DemoRequestModel, JudgmentRecord
from ..schemas import (
    DemoRequest,
    JudgmentAnalysis,
    JudgmentUpload,
    JudgmentUploadResponse,
    SolutionItem,
)
from ..services.judgment_pipeline import analyze_judgment
from ..services.pdf_processor import extract_text

router = APIRouter()


@router.get('/api/health')
def health_check():
    return {'status': 'ok'}


@router.get('/api/solutions', response_model=list[SolutionItem])
def get_solutions():
    return [
        SolutionItem(
            id='digitization',
            title='Judgment Digitization',
            description='Extract and structure legal judgments using AI.',
            icon='file-text',
        ),
        SolutionItem(
            id='workflows',
            title='Action Engine & Workflows',
            description='Automate legal tasks and case workflows.',
            icon='settings',
        ),
        SolutionItem(
            id='compliance',
            title='Compliance Tracking',
            description='Monitor regulatory compliance in real-time.',
            icon='shield-check',
        ),
    ]


@router.post('/api/contact/demo')
def request_demo(
    payload: DemoRequest, session: Session = Depends(get_session)
):
    record = DemoRequestModel(
        name=payload.name,
        email=payload.email,
        firm_name=payload.firm_name,
        message=payload.message,
    )
    session.add(record)
    session.commit()
    return {'status': 'received'}


@router.post('/api/judgment/upload', response_model=JudgmentUploadResponse)
async def upload_judgment(
    file: UploadFile = File(...),
    session: Session = Depends(get_session),
):
    content = await file.read()
    extracted_text, is_scanned = extract_text(content, file.content_type or '')

    upload = JudgmentUpload(
        filename=file.filename or 'upload',
        content_type=file.content_type or 'application/octet-stream',
        is_scanned=is_scanned,
        extracted_text=extracted_text,
    )

    record = JudgmentRecord(
        filename=upload.filename,
        content_type=upload.content_type,
        is_scanned=upload.is_scanned,
        extracted_text=upload.extracted_text,
    )
    session.add(record)
    session.commit()

    analysis: JudgmentAnalysis = analyze_judgment(extracted_text)

    return JudgmentUploadResponse(upload=upload, analysis=analysis)
