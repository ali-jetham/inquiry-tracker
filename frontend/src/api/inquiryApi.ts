import { type LoaderFunctionArgs, redirect } from "react-router";
import { api } from "./api";
import { authFetch, requireAdmin } from "./authApi";
import type {
  getInquiriesApiInquiryGetData,
  getInquiriesApiInquiryGetResponse,
  InquiryBase,
  InquiryIntent,
} from "./types/types.gen";

const PAGE_SIZE = 10;

export type InquiryFilters = Required<
  NonNullable<getInquiriesApiInquiryGetData["query"]>
>;

export const INQUIRY_INTENTS: InquiryIntent[] = [
  "Pricing",
  "Booking",
  "Complaint",
  "Feedback",
  "Service Question",
  "Other",
];

export type InquiryUrlState = {
  page: number;
  order_by: InquiryFilters["order_by"];
  intent: InquiryFilters["intent"];
};

export function isInquiryIntent(value: string): value is InquiryIntent {
  return INQUIRY_INTENTS.some((intent) => intent === value);
}

export function getInquiryUrlState(searchParams: URLSearchParams): InquiryUrlState {
  const requestedPage = Number(searchParams.get("page"));
  const orderBy = searchParams.get("order_by");

  return {
    page:
      Number.isSafeInteger(requestedPage) && requestedPage > 0
        ? requestedPage
        : 1,
    order_by: orderBy === "updated_at" ? "updated_at" : "created_at",
    intent: [...new Set(searchParams.getAll("intent").filter(isInquiryIntent))],
  };
}

export async function submitInquiry(values: InquiryBase): Promise<void> {
  await api("/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
}

export async function getInquiries(
  filters: InquiryFilters,
  signal?: AbortSignal,
): Promise<getInquiriesApiInquiryGetResponse> {
  const params = new URLSearchParams({
    limit: String(filters.limit),
    offset: String(filters.offset),
    order_by: filters.order_by,
  });
  filters.intent.forEach((intent) => params.append("intent", intent));

  const response = await authFetch(`/api/inquiry?${params}`, { signal });
  return response.json() as Promise<getInquiriesApiInquiryGetResponse>;
}

export async function inquiriesLoader({ request }: LoaderFunctionArgs) {
  requireAdmin();

  const { page, order_by, intent } = getInquiryUrlState(
    new URL(request.url).searchParams,
  );

  try {
    const inquiries = await getInquiries(
      {
        limit: PAGE_SIZE + 1,
        offset: (page - 1) * PAGE_SIZE,
        order_by,
        intent,
      },
      request.signal,
    );

    return {
      inquiries: inquiries.slice(0, PAGE_SIZE),
      hasNextPage: inquiries.length > PAGE_SIZE,
    };
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw redirect("/admin/login");
    }

    throw error;
  }
}
