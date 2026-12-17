from typing import Annotated

from fastapi import Depends, HTTPException, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from google import genai
from sqlalchemy.ext.asyncio import AsyncSession

from backend.db import engine
from backend.services.auth_service import validate_admin_token
from backend.services.inquiry_service import InquiryService

bearer_scheme = HTTPBearer(auto_error=False)


async def get_db():
    async with AsyncSession(engine, expire_on_commit=False) as session:
        yield session


def require_admin(
    cred: Annotated[
        HTTPAuthorizationCredentials | None,
        Depends(bearer_scheme),
    ],
) -> None:
    if cred is None:
        raise HTTPException(
            status_code=401,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )

    validate_admin_token(cred.credentials)


def get_inquiry_service(
    request: Request,
    db: Annotated[AsyncSession, Depends(get_db)],
) -> InquiryService:
    gemini_client: genai.Client = request.app.state.gemini_client
    return InquiryService(db, gemini_client)


InquiryServiceDep = Annotated[InquiryService, Depends(get_inquiry_service)]
