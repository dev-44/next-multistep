import { cookies } from "next/headers";
import { CompanyDataType } from "@/types/company-types";
import { ContactDataType } from "@/types/contact-types";

const STEP_COOKIE = "steps";

export async function getStepsCookie() {
  try {
    const raw = (await cookies()).get(STEP_COOKIE)?.value;
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.error("Error at retrieving step cookies: ", error);
    return {};
  }
}

const COMPANY_COOKIE = "company-data";

export async function getCompanyCookie(): Promise<CompanyDataType | null> {
  const raw = (await cookies()).get(COMPANY_COOKIE)?.value;
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error at retrieving company cookies: ", error);
    return null;
  }
}

const CONTACT_COOKIE = "contact-cookie";

export async function getContactCookie(): Promise<ContactDataType | null> {
  const raw = (await cookies()).get(CONTACT_COOKIE)?.value;
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error at retrieving contact cookies: ", error);
    return null;
  }
}
