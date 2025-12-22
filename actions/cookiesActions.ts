"use server";

import { cookies } from "next/headers";
import { COMPANY_COOKIE, CONTACT_COOKIE, STEP_COOKIE } from "@/utils/constants";

export default async function deleteAllCookies() {
  const cookieStore = await cookies();
  cookieStore.delete(COMPANY_COOKIE);
  cookieStore.delete(CONTACT_COOKIE);
  cookieStore.delete(STEP_COOKIE);

  return { ok: true };
}
