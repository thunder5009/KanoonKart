import io

import pdfplumber
import pytesseract
from PIL import Image
from PyPDF2 import PdfReader


def _extract_with_pypdf2(file_bytes: bytes) -> str:
    try:
        reader = PdfReader(io.BytesIO(file_bytes))
        return '\n'.join(page.extract_text() or '' for page in reader.pages).strip()
    except Exception:
        return ''


def _extract_with_pdfplumber(file_bytes: bytes) -> str:
    try:
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
            return '\n'.join(page.extract_text() or '' for page in pdf.pages).strip()
    except Exception:
        return ''


def _ocr_image(file_bytes: bytes) -> str:
    try:
        image = Image.open(io.BytesIO(file_bytes))
        return pytesseract.image_to_string(image).strip()
    except Exception:
        return ''


def _ocr_pdf(file_bytes: bytes) -> str:
    try:
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
            texts = []
            for page in pdf.pages:
                page_image = page.to_image(resolution=200).original
                texts.append(pytesseract.image_to_string(page_image))
            return '\n'.join(texts).strip()
    except Exception:
        return ''


def extract_text(file_bytes: bytes, content_type: str) -> tuple[str, bool]:
    if content_type.startswith('image/'):
        text = _ocr_image(file_bytes)
        return text, True

    text = _extract_with_pypdf2(file_bytes)
    if len(text) < 50:
        text = _extract_with_pdfplumber(file_bytes)

    is_scanned = len(text) < 50
    if is_scanned:
        ocr_text = _ocr_pdf(file_bytes)
        if ocr_text:
            text = ocr_text

    return text, is_scanned
