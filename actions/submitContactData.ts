"use server";

import { ContactDataType } from "@/types/contact-types";
import { cookies } from "next/headers";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function submitContactData(prevState: any, formData: FormData) {
  const data: ContactDataType = {
    firstName: formData.get("firstName") as string,
    lastName: formData.get("lastName") as string,
    email: formData.get("email") as string,
    phone: (formData.get("phone") as string) || "",
  };

  const errors: Partial<Record<keyof ContactDataType, string>> = {};

  //Set Cookies
  const cookie = await cookies();
  cookie.set("contact-data", JSON.stringify(data), {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/contact",
    maxAge: 60 * 60 * 24 * 2,
  });

  cookie.set("steps", JSON.stringify({ 1: true, 2: true }), {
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
