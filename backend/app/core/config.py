from pathlib import Path

from dotenv import load_dotenv
from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT_DIR = Path(__file__).resolve().parents[3]
load_dotenv(ROOT_DIR / '.env')


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=str(ROOT_DIR / '.env'),
        env_file_encoding='utf-8',
    )

    app_name: str = 'KanoonKart API'
    database_url: str = Field(default='sqlite:///./data/kanoonkart.db')
    groq_api_key: str | None = Field(default=None)
    allowed_origins: str = Field(
        default='http://localhost:5173,http://127.0.0.1:5173'
    )


settings = Settings()
