from typing import Annotated

from fastapi import APIRouter, Body

from backend.services.auth_service import authenticate

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("")
def auth(
    user: Annotated[str, Body()],
    password: Annotated[str, Body()],
) -> dict[str, str]:
    return authenticate(user, password)
