from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from backend.models.inquiry import InquiryIntent


class FilterParams(BaseModel):
    limit: int = Field(100, gt=0, le=100)
    offset: int = Field(0, ge=0)
    order_by: Literal["created_at", "updated_at"] = "created_at"
    intent: list[InquiryIntent] = Field(default_factory=list)


class InquiryAIResult(BaseModel):
    intent: InquiryIntent
    draft_reply: str


class InquiryBase(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=1, max_length=100)
    email: EmailStr = Field(max_length=254)
    phone: str = Field(min_length=1, max_length=32)
    message: str = Field(min_length=1, max_length=1000)


class InquiryRead(InquiryBase):
    id: int
    intent: InquiryIntent | None = None
    draft_reply: str | None = None
    created_at: datetime
    updated_at: datetime
