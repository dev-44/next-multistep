"use client";

import { StatusChip } from "@/components/StatusChip";
import { Header, Separator, Title } from "./FormHeader.styles";

export default function FormHeader() {
  return (
    <>
      <Header>
        <Title>New Company</Title>
        <StatusChip />
      </Header>
      <Separator />
    </>
  );
}
