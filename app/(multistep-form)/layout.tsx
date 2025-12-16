import React from "react";
import { MultiStepLayout } from "@/components/MultiStepLayout";
import {
  getCompanyCookie,
  getContactCookie,
  getStepsCookie,
} from "@/lib/cookies/cookies";
import GlobalStoresHydrator from "@/components/GlobalStoreHydrator/GlobalStoreHydrator";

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

  // return (
  //   <MultiStepLayout stepsCookie={stepsCookie}>{children}</MultiStepLayout>
  // );

  return (
    <GlobalStoresHydrator company={company} contact={contact} steps={steps}>
      <MultiStepLayout>{children}</MultiStepLayout>
    </GlobalStoresHydrator>
  );
}
