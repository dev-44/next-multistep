"use server";

import { submitCompany } from "@/lib/api/company-api";
import { mapToApiToPayload } from "@/lib/mapper/company-mappers";
import { CompanyDataType } from "@/types/company-types";
import { ContactDataType } from "@/types/contact-types";
import { cookies } from "next/headers";

export type SubmitResult = {
  ok: boolean;
  message: string;
};

export async function submitCompanyAction(
  company: CompanyDataType,
  contact: ContactDataType
): Promise<SubmitResult> {
  try {
    const payload = mapToApiToPayload(company, contact);
    const response = await submitCompany(payload);

    if (response.status === "error") {
      return {
        ok: false,
        message: response.message,
      };
    }

    //Set Cookies
    const cookie = await cookies();
    cookie.set("steps", JSON.stringify({ 1: true, 2: true, 3: true }), {
      httpOnly: true,
      secure: false,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 2,
    });

    return {
      ok: true,
      message: response.message,
    };
  } catch (error) {
    return {
      ok: false,
      message: "Sorry, we are having technical issues. Try again.",
    };
  }
}
