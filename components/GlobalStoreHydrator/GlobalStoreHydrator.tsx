"use client";

import { useCompanyStore } from "@/store/company-store";
import { useContactStore } from "@/store/contact-store";
import { useStepsStore } from "@/store/steps-store";
import { CompanyDataType } from "@/types/company-types";
import { ContactDataType } from "@/types/contact-types";
import { StepsType } from "@/types/step-types";
import { useEffect, useRef } from "react";

type GlobalStoresHydratorProps = {
  company: CompanyDataType | null;
  contact: ContactDataType | null;
  steps: StepsType | null;
  children: React.ReactNode;
};

export default function GlobalStoresHydrator({
  company,
  contact,
  steps,
  children,
}: GlobalStoresHydratorProps) {
  const hydratedRef = useRef(false);

  const hydrateCompany = useCompanyStore((s) => s.hydrate);
  const hydrateContact = useContactStore((s) => s.hydrate);
  const hydrateSteps = useStepsStore((s) => s.hydrate);

  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;

    if (company) hydrateCompany(company);
    if (contact) hydrateContact(contact);
    if (steps) hydrateSteps(steps);
  }, [company, contact, steps, hydrateCompany, hydrateContact, hydrateSteps]);

  return children;
}
