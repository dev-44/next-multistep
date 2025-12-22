type FormErrors = Partial<Record<keyof CompanyDataType, string>>;

export type CompanyDataType = {
  businessName: string;
  type: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
};

export interface CompanyState extends CompanyDataType {
  isHydrating?: boolean;
  isHydrated?: boolean;
  errors?: FormErrors;
  setField: <K extends keyof CompanyDataType>(
    key: K,
    value: CompanyDataType[K]
  ) => void;
  setError: (key: keyof CompanyDataType, message: string) => void;
  hydrate: (data: CompanyDataType) => void;
  setIsHydrating: (value: boolean) => void;
  reset: () => void;
}
