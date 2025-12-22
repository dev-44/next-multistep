"use server";

import { ContactDataType } from "@/types/contact-types";
import { cookies } from "next/headers";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\(\d{3}\) \d{3}-\d{4}$/;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function submitContactData(prevState: any, formData: FormData) {
  const data: ContactDataType = {
    firstName: formData.get("firstName") as string,
    lastName: formData.get("lastName") as string,
    email: formData.get("email") as string,
    phone: (formData.get("phone") as string) || "",
  };

  const { firstName, lastName, email, phone } = data;

  // Validations
  const errors: Partial<Record<keyof ContactDataType, string>> = {};

  if (!firstName || firstName.trim().length === 0) {
    errors.firstName = "First Name is required";
  }

  if (!lastName || lastName.trim().length === 0) {
    errors.lastName = "Last Name is required";
  }

  if (!email || email.trim().length === 0) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Email must be a well-formed address";
  }

  if (!phone || phone.trim().length === 0) {
    errors.phone = "Phone is required";
  } else if (!PHONE_REGEX.test(phone.trim())) {
    errors.phone = "Phone must be in the format (000) 000-0000";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors,
    };
  }

  //Set Cookies
  const cookie = await cookies();
  cookie.set("contact-data", JSON.stringify(data), {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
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
