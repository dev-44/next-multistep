import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type StepsState = {
  completedSteps: Record<number, boolean>;
  isHydrated?: boolean;
  isRedirecting?: boolean;
  inProgress: boolean;
  success: boolean;
  error: boolean;

  hydrate: (initial: Record<number, boolean>) => void;
  setCompletedStep: (step: number) => void;
  setRedirecting: (value: boolean) => void;
  setIsSuccess: (value: boolean) => void;
  setIsError: (value: boolean) => void;
  reset: () => void;
};

export const useStepsStore = create<StepsState>()(
  // persist(
  devtools(
    (set) => ({
      completedSteps: {},
      isHydrated: false,
      isRedirecting: false,
      inProgress: true,
      success: false,
      error: false,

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
          (state) => {
            return {
              completedSteps: { ...state.completedSteps, [step]: true },
            };
          },
          false,
          "steps/setCompletedStep"
        ),
      setRedirecting: (value) =>
        set({ isRedirecting: value }, false, "steps/setRedirecting"),

      setIsSuccess: (value) =>
        set(
          (state) => {
            return {
              ...state,
              inProgress: false,
              success: value,
              error: false,
            };
          },
          false,
          "steps/setIsSuccess"
        ),

      setIsError: (value) =>
        set(
          (state) => {
            return {
              ...state,
              inProgress: false,
              success: false,
              error: value,
            };
          },
          false,
          "steps/setIsError"
        ),

      reset: () =>
        set(
          (state) => ({
            ...state,
            completedSteps: {},
            inProgress: true,
            success: false,
            error: false,
          }),
          false,
          "steps/reset"
        ),
    }),

    { name: "steps-store" }
  )
  // { name: "steps-store" }
);
// );
