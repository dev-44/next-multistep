"use client";

import { useStepsStore } from "@/store/steps-store";
import { SidebarContainer, Step } from "./SidebarMenu.styles";
import { usePathname } from "next/navigation";
import Image from "next/image";

type SidebarStep = {
  number: number;
  label: string;
  path: string;
  active?: boolean;
};

// interface SidebarMenuProps {
//   steps?: SidebarStep[];
// }

export default function SidebarMenu() {
  const path = usePathname();
  const completedSteps = useStepsStore((s) => s.completedSteps);

  const imagePath = "/check.svg";

  const steps: SidebarStep[] = [
    {
      number: 1,
      label: "Business structure",
      path: "/",
      active: path.endsWith("/") ? true : false,
    },
    {
      number: 2,
      label: "Contact person",
      path: "/contact",
      active: path.startsWith("/contact") ? true : false,
    },
    {
      number: 3,
      label: "Review & submit",
      path: "/review",
      active: path.startsWith("/review") ? true : false,
    },
  ];

  return (
    <SidebarContainer>
      {steps.map((step) => {
        const isReview = step.path === "/review";

        return (
          <Step
            key={step.number}
            href={step.path !== "/review" ? step.path : "#"}
            $active={step.active}
            $disabled={isReview}
          >
            {completedSteps[step.number] && (!step.active || isReview) ? (
              <Image src={imagePath} alt="Check Icon" width={26} height={26} />
            ) : (
              <div className="number">{step.number}</div>
            )}

            <span className="label">{step.label}</span>
          </Step>
        );
      })}
    </SidebarContainer>
  );
}
