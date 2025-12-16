import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type StepsState = {
  completedSteps: Record<number, boolean>;
  isHydrated?: boolean;
  isRedirecting: boolean;

  hydrate: (initial: Record<number, boolean>) => void;
  setCompletedStep: (step: number) => void;
  setRedirecting: (value: boolean) => void;
};

export const useStepsStore = create<StepsState>()(
  // persist(
  devtools(
    (set) => ({
      completedSteps: {},
      isHydrated: false,
      isRedirecting: false,

      hydrate: (initial) =>
        set(
          () => ({
            completedSteps: initial,
            isHydrated: true,
            isHydrating: false,
          }),
          false,
          "steps/hydrate"
        ),

      setCompletedStep: (step) =>
        set(
          (state) => ({
            completedSteps: { ...state.completedSteps, [step]: true },
          }),
          false,
          "steps/setCompletedStep"
        ),
      setRedirecting: (value) =>
        set({ isRedirecting: value }, false, "steps/setRedirecting"),
    }),
    { name: "steps-store" }
  )
  // { name: "steps-store" }
);
// );
