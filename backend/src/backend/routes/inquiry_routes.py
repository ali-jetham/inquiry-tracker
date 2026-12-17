from typing import Annotated

from fastapi import APIRouter, Depends, Query

from backend.dependencies import InquiryServiceDep, require_admin
from backend.schemas.inquiry import FilterParams, InquiryBase, InquiryRead

router = APIRouter(prefix="/api/inquiry", tags=["inquiry"])


@router.get(
    "",
    response_model=list[InquiryRead],
    dependencies=[Depends(require_admin)],
)
async def get_inquiries(
    filter_params: Annotated[FilterParams, Query()],
    service: InquiryServiceDep,
):
    return await service.get_inquiries(filter_params)


@router.post("", response_model=InquiryRead, status_code=201)
async def create_inquiry(inquiry: InquiryBase, service: InquiryServiceDep):
    return await service.create_inquiry(inquiry)
