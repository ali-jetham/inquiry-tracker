from sqlalchemy.ext.asyncio import create_async_engine
from sqlmodel import SQLModel

from backend import models  # noqa: F401
from backend.settings import settings

engine = create_async_engine(settings.DB_URL)


async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
