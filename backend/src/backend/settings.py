from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

ENV_FILE = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    DB_URL: str = "postgresql+psycopg://postgres:postgres@localhost:5432/postgres"
    ADMIN_USER: str
    ADMIN_PASS: str
    JWT_SECRET: str
    GEMINI_API_KEY: str
    model_config = SettingsConfigDict(env_file=ENV_FILE)


settings = Settings()  # type: ignore
