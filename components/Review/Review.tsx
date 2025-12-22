"use client";

import { useStepsStore } from "@/store/steps-store";
import {
  AddressData,
  ButtonPrimary,
  Data,
  EditLink,
  FieldName,
  GridTwoBody,
  GridTwoTitle,
  MainContainer,
  SectionContainer,
  Title,
} from "./Review.styles";
import { useCompanyStore } from "@/store/company-store";
import { useContactStore } from "@/store/contact-store";
import { submitCompanyAction } from "@/actions/submitCompanyAction";
import { StatusMessage } from "@/components/StatusMessage";
import { useState } from "react";
import { useRouter } from "next/navigation";
import deleteAllCookies from "@/actions/cookiesActions";

export default function Review() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const router = useRouter();

  const isRedirecting = useStepsStore((s) => s.isRedirecting);
  const success = useStepsStore((state) => state.success);
  const setCompletedStep = useStepsStore((state) => state.setCompletedStep);
  const setIsSuccess = useStepsStore((state) => state.setIsSuccess);
  const setIsError = useStepsStore((state) => state.setIsError);
  const resetSteps = useStepsStore((state) => state.reset);

  const businessName = useCompanyStore((s) => s.businessName);
  const type = useCompanyStore((s) => s.type);
  const address1 = useCompanyStore((s) => s.address1);
  const address2 = useCompanyStore((s) => s.address2);
  const city = useCompanyStore((s) => s.city);
  const state = useCompanyStore((s) => s.state);
  const zip = useCompanyStore((s) => s.zip);
  const isHydratingCompany = useCompanyStore((s) => s.isHydrating);
  const resetCompany = useCompanyStore((state) => state.reset);

  const firstName = useContactStore((state) => state.firstName);
  const lastName = useContactStore((state) => state.lastName);
  const email = useContactStore((state) => state.email);
  const phone = useContactStore((state) => state.phone);
  const isHydratingContact = useContactStore((state) => state.isHydrating);
  const resetContact = useContactStore((state) => state.reset);

  if (isRedirecting || isHydratingCompany || isHydratingContact) {
    return <div style={{ padding: "2rem", textAlign: "center" }}>Loading…</div>;
  }

  const handleSubmit = async () => {
    // Reiniciar el proceso. Limpiar todos los estados de zustand y cookies
    if (success) {
      setLoading(true);
      resetSteps();
      resetCompany();
      resetContact();
      useCompanyStore.persist.clearStorage();
      useContactStore.persist.clearStorage();
      const result = await deleteAllCookies();
      if (result.ok) {
        setLoading(false);
        router.push("/");
      }
      return;
    }

    setLoading(true);
    setMessage(null);
    setError(false);

    const company = {
      businessName,
      type,
      address1,
      address2,
      city,
      state,
      zip,
    };

    const contact = {
      firstName,
      lastName,
      email,
      phone,
    };

    const result = await submitCompanyAction(company, contact);

    setLoading(false);
    setMessage(result.message);

    if (result.ok) {
      setCompletedStep(3);
      setIsSuccess(true);
    } else {
      setIsError(true);
      setError(true);
    }
  };

  return (
    <MainContainer>
      <GridTwoTitle>
        <Title>Business structure</Title>
        <EditLink href={"/"}>Edit</EditLink>
      </GridTwoTitle>
      <SectionContainer>
        <GridTwoBody>
          <FieldName>Name:</FieldName>
          <Data>{businessName}</Data>
        </GridTwoBody>
        <GridTwoBody>
          <FieldName>Type:</FieldName>
          <Data>{type}</Data>
        </GridTwoBody>
        <GridTwoBody>
          <FieldName>Address: </FieldName>
          <AddressData>
            <Data>{address1}</Data>
            {address2 && <Data>{address2}</Data>}
            <Data>{`${city}, ${state} ${zip}`}</Data>
          </AddressData>
        </GridTwoBody>
      </SectionContainer>
      <SectionContainer>
        <GridTwoTitle>
          <Title>Contact person</Title>
          <EditLink href={"/contact"}>Edit</EditLink>
        </GridTwoTitle>
        <GridTwoBody>
          <FieldName>Name:</FieldName>
          <Data>{`${firstName} ${lastName}`}</Data>
        </GridTwoBody>
        <GridTwoBody>
          <FieldName>Email:</FieldName>
          <Data>{email}</Data>
        </GridTwoBody>
        <GridTwoBody>
          <FieldName>Phone:</FieldName>
          <Data>{phone}</Data>
        </GridTwoBody>
      </SectionContainer>
      <StatusMessage error={error} message={message} />
      <ButtonPrimary type="button" onClick={handleSubmit}>
        {success
          ? "Start Over →"
          : loading
          ? "Processing..."
          : "Confirm & Submit →"}
      </ButtonPrimary>
    </MainContainer>
  );
}
