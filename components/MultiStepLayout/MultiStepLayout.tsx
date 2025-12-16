"use client";

import { SidebarMenu } from "@/components/SidebarMenu";
import {
  FormWrapper,
  LayoutWrapper,
  SidebarWrapper,
} from "@/components/MultiStepLayout/MultiStepLayout.styles";
import React from "react";
import { StepsType } from "@/types/step-types";
import { StepsHydrator } from "../StepsHydrator/StepsHydrator";

type MultiStepLayoutProps = {
  children: React.ReactNode;
};

export default function MultiStepLayout({ children }: MultiStepLayoutProps) {
  return (
    <LayoutWrapper>
      <SidebarWrapper>
        <SidebarMenu />
      </SidebarWrapper>
      <FormWrapper>
        <StepsHydrator />
        {children}
      </FormWrapper>
    </LayoutWrapper>
  );
}
