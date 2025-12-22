type FormErrors = Partial<Record<keyof ContactDataType, string>>;

export type ContactDataType = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export interface ContactState extends ContactDataType {
  isHydrating?: boolean;
  isHydrated?: boolean;
  errors?: FormErrors;
  setField: <K extends keyof ContactDataType>(
    key: K,
    value: ContactDataType[K]
  ) => void;
  setError: (key: keyof ContactDataType, message: string) => void;
  hydrate: (data: ContactDataType) => void;
  setIsHydrating: (value: boolean) => void;
  reset: () => void;
}
