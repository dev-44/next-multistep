"use client";

import { Wrapper } from "./FieldError.styles";
import Image from "next/image";

type FormErrors<T> = Partial<Record<keyof T, string>>;

type FieldErrorProps<T extends object> = {
  errors?: FormErrors<T>;
  field: keyof T;
};

export default function FieldError<T extends object>({
  errors,
  field,
}: FieldErrorProps<T>) {
  const error = errors?.[field];

  if (!error) return null;

  const imageSource = "/warning.svg";

  return (
    <Wrapper>
      <Image src={imageSource} alt="Warning Icon" width={16} height={16} />
      {error}
    </Wrapper>
  );
}
