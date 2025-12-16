"use client";

import { useStepsStore } from "@/store/steps-store";
// import { StepsType } from "@/types/step-types";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

export const STEP_PATH: Record<number, string> = {
  1: "/",
  2: "/contact",
  3: "/review",
};

export const STEP_ORDER = [1, 2, 3];

export function StepsHydrator() {
  // const hydrate = useStepsStore((s) => s.hydrate);
  const isHydrated = useStepsStore((s) => s.isHydrated);
  const completedSteps = useStepsStore((s) => s.completedSteps);
  const setRedirecting = useStepsStore((s) => s.setRedirecting);

  const pathname = usePathname();
  const router = useRouter();
  const hasRedirected = useRef(false);

  // 1️⃣ Hidratar store
  // useEffect(() => {
  //   if (!isHydrated) hydrate(initial);
  // }, [initial, isHydrated, hydrate]);

  // 2️⃣ Navegación automática post-hidratación
  useEffect(() => {
    if (!isHydrated) return;
    if (hasRedirected.current) {
      setRedirecting(false);
      return;
    }

    const currentStep = STEP_ORDER.find((step) => STEP_PATH[step] === pathname);
    console.log("Current Step: ", currentStep);

    const doneSteps = Object.keys(completedSteps);
    console.log("Done Steps: ", doneSteps);

    const isAlreadyDone = doneSteps.some(
      (step) => step === currentStep?.toString()
    );
    console.log("Is Already Done: ", isAlreadyDone);

    if (!isAlreadyDone) {
      hasRedirected.current = true;
      console.log("No necesitamos redireccionamiento");
      return;
    }

    // Devuelve el primer false
    const nextIncompleteStep = STEP_ORDER.find(
      (step) => !completedSteps?.[step]
    );

    if (nextIncompleteStep === 1) {
      hasRedirected.current = true;
      console.log("No necesitamos redireccionamiento 2do caso");
      return;
    }

    if (nextIncompleteStep) {
      setRedirecting(true);
      hasRedirected.current = true;
      router.replace(STEP_PATH[nextIncompleteStep]);
    }
  }, [isHydrated, completedSteps, pathname]);

  return null;
}
