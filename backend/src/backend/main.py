from pathlib import Path

from fastapi import FastAPI
from fastapi.concurrency import asynccontextmanager
from google import genai
from google.genai import types
from scalar_fastapi import add_scalar_reference

from backend.db import engine, init_db
from backend.routes import auth_routes, inquiry_routes
from backend.settings import settings

DIST_DIR = Path(__file__).resolve().parents[2] / "dist"


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.gemini_client = genai.Client(
        api_key=settings.GEMINI_API_KEY,
        http_options=types.HttpOptions(timeout=60_000),
    )
    await init_db()
    try:
        yield
    finally:
        app.state.gemini_client.close()
        await engine.dispose()


app = FastAPI(lifespan=lifespan)
app.frontend("/", directory="dist")
app.include_router(inquiry_routes.router)
app.include_router(auth_routes.router)

add_scalar_reference(app)
