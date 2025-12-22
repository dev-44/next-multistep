import { CompanyState } from "@/types/company-types";
import { create } from "zustand";
import { devtools, persist, subscribeWithSelector } from "zustand/middleware";

export const useCompanyStore = create<CompanyState>()(
  persist(
    subscribeWithSelector(
      devtools(
        (set) => ({
          businessName: "",
          type: "",
          address1: "",
          address2: "",
          city: "",
          state: "",
          zip: "",
          isHydrating: true,
          isHydrated: false,
          errors: {},

          setField: (key, value) =>
            set(
              (state) => {
                return {
                  [key]: value,
                  errors: { ...state.errors, [key]: "" }, // Se borra el error si el usuario reescribe, pero mantiene el resto
                };
              },
              false,
              `company/setField/${key}`
            ),

          setError: (key, message) =>
            set((state) => ({
              errors: { ...state.errors, [key]: message },
            })),

          hydrate: (data) => {
            set(
              {
                ...data,
                isHydrated: true,
                isHydrating: false,
              },
              false,
              "company/hydrate"
            );
          },

          setIsHydrating: (value) =>
            set({ isHydrating: value }, false, "company/setIsHydrating"),

          reset: () =>
            set(
              (state) => ({
                ...state,
                businessName: "",
                type: "",
                address1: "",
                address2: "",
                city: "",
                state: "",
                zip: "",
                errors: {},
              }),
              false,
              "company/reset"
            ),
        }),
        { name: "company-store" }
      )
    ),
    { name: "company-store" }
  )
);
