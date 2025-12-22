import { ApiResponse } from "@/types/api";

const ENDPOINT = "https://ss-company.free.beeceptor.com/company";

export async function submitCompany(payload: unknown): Promise<ApiResponse> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(" Unexpected server error");
  }

  return res.json();
}
