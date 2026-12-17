from datetime import datetime
from enum import Enum

from sqlalchemy import Column, DateTime, func
from sqlmodel import Field, SQLModel


class InquiryIntent(str, Enum):
    PRICING = "Pricing"
    BOOKING = "Booking"
    COMPLAINT = "Complaint"
    FEEDBACK = "Feedback"
    SERVICE_QUESTION = "Service Question"
    OTHER = "Other"


class Inquiry(SQLModel, table=True):
    id: int | None = Field(primary_key=True)
    name: str
    email: str
    phone: str
    message: str
    intent: InquiryIntent | None = None
    draft_reply: str | None = None
    created_at: datetime = Field(
        sa_column=Column(
            DateTime(timezone=True),
            nullable=False,
            server_default=func.now(),
        )
    )
    updated_at: datetime = Field(
        sa_column=Column(
            DateTime(timezone=True),
            nullable=False,
            server_default=func.now(),
            onupdate=func.now(),
        )
    )
