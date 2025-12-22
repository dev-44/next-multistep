import React from "react";
import { MultiStepLayout } from "@/components/MultiStepLayout";
import {
  getCompanyCookie,
  getContactCookie,
  getStepsCookie,
} from "@/lib/cookies/cookies";
import GlobalStoresHydrator from "@/components/GlobalStoreHydrator/GlobalStoreHydrator";
import { FormHeader } from "@/components/FormHeader";

type NewCompanyLayoutProps = {
  children: React.ReactNode;
};

export default async function NewCompanyLayout({
  children,
}: NewCompanyLayoutProps) {
  const [company, contact, steps] = await Promise.all([
    getCompanyCookie(),
    getContactCookie(),
    getStepsCookie(),
  ]);

  return (
    <GlobalStoresHydrator company={company} contact={contact} steps={steps}>
      <FormHeader />
      <MultiStepLayout>{children}</MultiStepLayout>
    </GlobalStoresHydrator>
  );
}
