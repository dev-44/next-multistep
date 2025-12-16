"use client";

import { useStepsStore } from "@/store/steps-store";
import {
  AddressData,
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

export default function Review() {
  const isRedirecting = useStepsStore((s) => s.isRedirecting);

  const businessName = useCompanyStore((s) => s.businessName);
  const type = useCompanyStore((s) => s.type);
  const address1 = useCompanyStore((s) => s.address1);
  const address2 = useCompanyStore((s) => s.address2);
  const city = useCompanyStore((s) => s.city);
  const stateValue = useCompanyStore((s) => s.state);
  const zip = useCompanyStore((s) => s.zip);

  const firstName = useContactStore((state) => state.firstName);
  const lastName = useContactStore((state) => state.lastName);
  const email = useContactStore((state) => state.email);
  const phone = useContactStore((state) => state.phone);

  if (isRedirecting) {
    return <div style={{ padding: "2rem", textAlign: "center" }}>Loading…</div>;
  }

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
            <Data>{`${city}, ${stateValue} ${zip}`}</Data>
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
    </MainContainer>
  );
}
