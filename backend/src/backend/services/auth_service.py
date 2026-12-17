from datetime import UTC, datetime, timedelta

import bcrypt
import jwt
from fastapi import HTTPException

from backend.settings import settings


def authenticate(user: str, password: str) -> dict[str, str]:
    if len(password.encode("utf-8")) > 72:
        raise HTTPException(status_code=422, detail="Password is too long")

    password_matches = bcrypt.checkpw(
        password.encode("utf-8"),
        settings.ADMIN_PASS.encode("utf-8"),
    )
    if user != settings.ADMIN_USER or not password_matches:
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = jwt.encode(
        {
            "sub": user,
            "exp": datetime.now(UTC) + timedelta(minutes=30),
        },
        settings.JWT_SECRET,
        algorithm="HS256",
    )
    return {"access_token": token, "token_type": "bearer"}


def validate_admin_token(token: str) -> None:
    try:
        claims = jwt.decode(
            token,
            settings.JWT_SECRET,
            algorithms=["HS256"],
            options={"require": ["exp", "sub"]},
        )
    except jwt.InvalidTokenError as exc:
        raise HTTPException(
            status_code=401,
            detail="Invalid token",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc

    if claims.get("sub") != settings.ADMIN_USER:
        raise HTTPException(
            status_code=401,
            detail="Invalid token",
            headers={"WWW-Authenticate": "Bearer"},
        )
