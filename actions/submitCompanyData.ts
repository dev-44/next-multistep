"use server";

import { CompanyDataType } from "@/types/company-types";
import { cookies } from "next/headers";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function submitCompanyData(prevState: any, formData: FormData) {
  const data: CompanyDataType = {
    businessName: formData.get("businessName") as string,
    type: formData.get("type") as string,
    address1: formData.get("address1") as string,
    address2: (formData.get("address2") as string) || "",
    city: formData.get("city") as string,
    state: formData.get("state") as string,
    zip: formData.get("zip") as string,
  };

  const { businessName, type, address1, city, state, zip } = data;

  const errors: Partial<Record<keyof CompanyDataType, string>> = {};

  const ZIP_REGEX = /^\d{5}$/;

  if (!businessName || businessName.trim().length === 0)
    errors.businessName = "Business Name is required";

  if (!type) errors.type = "Company Type is required";

  if (!address1 || address1.trim().length === 0)
    errors.address1 = "Adress is required";

  if (!city || city.trim().length === 0) errors.city = "City is required";

  if (!state) errors.state = "State is required";

  if (!zip || zip.trim().length === 0) {
    errors.zip = "Zip is required";
  } else if (!ZIP_REGEX.test(zip.trim())) {
    errors.zip = "Zip must be exactly 5 digits";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors,
    };
  }

  // Set Cookies
  const cookieStore = await cookies();
  cookieStore.set("company-data", JSON.stringify(data), {
    httpOnly: true,
    secure: false, // Firefox no permite secure en localhost
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 2,
  });

  cookieStore.set("steps", JSON.stringify({ 1: true }), {
    httpOnly: true,
    secure: false,
    // secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 2,
  });

  return {
    ok: true,
    errors,
  };
}
