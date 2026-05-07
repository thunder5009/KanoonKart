# KanoonKart LegalAI Platform

Premium LegalAI platform focused on judgment digitization, workflow automation, and compliance tracking for the Indian legal market.

## Key Features
- Gradient-rich hero with particle network, gavel podium, and tricolor accents
- Glassmorphism feature cards with hover lift and gold glow
- FastAPI backend with PDF processing and structured judgment analysis
- Docker setup for one-command deployment

## Tech Stack
- Frontend: React + TypeScript + Vite + Tailwind CSS + Framer Motion + React Router
- Backend: FastAPI + Pydantic v2 + SQLAlchemy 2.0
- PDF/OCR: PyPDF2, pdfplumber, pytesseract

## Local Development

### 1) Frontend
```
npm install
npm run dev
```

### 2) Backend
```
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 3) Environment Variables
Copy the sample environment file and update values as needed.
```
copy .env.example .env
```

- `GROQ_API_KEY` is required for real LLM analysis (uses Llama 3.3 70B via Groq).
- OCR requires Tesseract to be installed on the host machine.

### 4) Tests
```
cd backend
pytest
```

## Docker
```
docker compose up --build
```
- Frontend: http://localhost:5173
- Backend: http://localhost:8000

## Notes
- The gavel illustration is represented with Lucide icons and gradients. Replace with a production asset as needed.
- The OCR pipeline is a stub and will attempt Tesseract when available.
