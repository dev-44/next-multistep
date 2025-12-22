import { ContactState } from "@/types/contact-types";
import { create } from "zustand";
import { devtools, persist, subscribeWithSelector } from "zustand/middleware";

export const useContactStore = create<ContactState>()(
  persist(
    subscribeWithSelector(
      devtools(
        (set) => ({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          isHydrating: true,
          isHydrated: false,
          errors: {},
          setField: (key, value) =>
            set(
              (state) => ({
                [key]: value,
                errors: { ...state.errors, [key]: "" },
              }),
              false,
              `contact/setField/${key}`
            ),
          setError: (key, message) =>
            set(
              (state) => ({ errors: { ...state.errors, [key]: message } }),
              false,
              `company/setError/${key}`
            ),
          hydrate: (data) =>
            set(
              { ...data, isHydrated: true, isHydrating: false },
              false,
              "contact/hydrate"
            ),
          setIsHydrating: (value) =>
            set({ isHydrating: value }, false, "contact/isHydrating"),
          reset: () =>
            set(
              (state) => ({
                ...state,
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                errors: {},
              }),
              false,
              "contact/reset"
            ),
        }),
        { name: "contact-store" }
      )
    ),
    { name: "contact-store" }
  )
);
