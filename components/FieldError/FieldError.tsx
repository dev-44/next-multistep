"use client";

import { useCompanyStore } from "@/store/company-store";

import { Wrapper } from "./FieldError.styles";
import Image from "next/image";
import { CompanyDataType } from "@/types/company-types";

export default function FieldError({
  field,
}: {
  field: keyof CompanyDataType;
}) {
  const error = useCompanyStore((s) => s.errors?.[field] ?? "");
  console.log("Esto es Field Error");
  console.log(error);

  if (!error) return null;

  const imageSource = "/warning.svg";

  return (
    <Wrapper>
      <Image src={imageSource} alt="Warning Icon" width={16} height={16} />
      {error}
    </Wrapper>
  );
}
