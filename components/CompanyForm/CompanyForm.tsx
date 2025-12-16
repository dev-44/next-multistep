"use client";

import {
  FormContainer,
  SectionTitle,
  FormField,
  Label,
  Input,
  Select,
  GridTwo,
} from "./CompanyForm.styles";
import companyTypes from "@/data/company-types";
import states from "@/data/states";
import { useCompanyStore } from "@/store/company-store";

import { useActionState, useEffect } from "react";
import { submitCompanyData } from "@/actions/submitCompanyData";
import { FieldError } from "../FieldError";

import { useStepsStore } from "@/store/steps-store";
import { SubmitButton } from "@/components/SubmitButton";
import { useRouter } from "next/navigation";
import { CompanyDataType } from "@/types/company-types";

const initialState = { ok: false, errors: {} };

// type CompanyFormProps = {
//   initialData: CompanyDataType | null;
// };

export default function CompanyForm() {
  const businessName = useCompanyStore((s) => s.businessName);
  const type = useCompanyStore((s) => s.type);
  const address1 = useCompanyStore((s) => s.address1);
  const address2 = useCompanyStore((s) => s.address2);
  const city = useCompanyStore((s) => s.city);
  const stateValue = useCompanyStore((s) => s.state);
  const zip = useCompanyStore((s) => s.zip);
  const errors = useCompanyStore((s) => s.errors);

  const setField = useCompanyStore((s) => s.setField);
  const hydrate = useCompanyStore((s) => s.hydrate);
  const isHydrating = useCompanyStore((s) => s.isHydrating);
  const setIsHydrating = useCompanyStore((s) => s.setIsHydrating);
  const setError = useCompanyStore((s) => s.setError);
  const isHydrated = useCompanyStore((s) => s.isHydrated);

  const setCompletedStep = useStepsStore((s) => s.setCompletedStep);
  const isRedirecting = useStepsStore((s) => s.isRedirecting);

  const [state, formAction] = useActionState(submitCompanyData, initialState);

  const router = useRouter();

  useEffect(() => {
    // if (!initialData) {
    //   setIsHydrating(false);
    //   return;
    // }
    // Si YA está hidratado → NO hidratamos de nuevo
    // if (isHydrated) {
    //   console.log("Store ya estaba hidratado");
    //   setIsHydrating(false);
    //   return;
    // }
    // // 2. Suscribo al flag
    // const unsubscribe = useCompanyStore.subscribe(
    //   (s) => s.isHydrated,
    //   () => {
    //     // 3. cuando cambie, la hidratación terminó
    //     setIsHydrating(false);
    //     unsubscribe();
    //     console.log("Se acabo la hidratacion");
    //   }
    // );
    // console.log("Se dispara la hidratación por PRIMERA VEZ");
    // hydrate(initialData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!state.ok) {
      return;
    } else {
      setCompletedStep(1);
      router.push("/contact");
    }
  }, [state.ok, setCompletedStep, router]);

  useEffect(() => {
    if (state?.errors) {
      Object.entries(state.errors).forEach(([field, message]) => {
        setError(field as keyof CompanyDataType, message as string);
      });
    }
  }, [state.errors, setError]);

  if (isHydrating || isRedirecting) {
    return <div style={{ padding: "2rem", textAlign: "center" }}>Loading…</div>;
  }

  /*
  const handleSubmit = async () => {
    const data: CompanyDataType = {
      businessName,
      type,
      address1,
      address2,
      city,
      state: stateValue,
      zip,
    };

    // const result = await validateCompany(data);

    if (!result.ok && result.errors) {
      Object.entries(result.errors).forEach(([field, message]) => {
        setError(field as keyof CompanyDataType, message as string);
      });

      return;
    }

    markCompleted(1);
    const updatedSteps = { ...completedSteps, 1: true };
    // await saveStepCookie(updatedSteps);

    router.push("/contact");
  };
  */

  return (
    <FormContainer action={formAction}>
      {/* Business Name */}
      <FormField>
        <Label>Business name</Label>
        <Input
          type="text"
          name="businessName"
          placeholder="Registered business name"
          className="input"
          value={businessName}
          onChange={(e) => setField("businessName", e.target.value)}
          $error={!!errors?.businessName}
        />
        {errors?.businessName && <FieldError field="businessName" />}
      </FormField>

      {/* Type */}
      <FormField>
        <Label>Type</Label>
        <Select
          value={type}
          name="type"
          onChange={(e) => setField("type", e.target.value)}
          $error={!!errors?.type}
          required
        >
          <option value="" disabled hidden>
            Type of business
          </option>
          {companyTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
        {errors?.type && <FieldError field="type" />}
      </FormField>

      {/* Address */}
      <SectionTitle>Address</SectionTitle>

      <FormField>
        <Input
          type="text"
          placeholder="Address line 1"
          name="address1"
          value={address1}
          onChange={(e) => setField("address1", e.target.value)}
          required
        />
        {errors?.address1 && <FieldError field="address1" />}
      </FormField>

      <FormField>
        <Input
          type="text"
          placeholder="Address line 2 (optional)"
          name="address2"
          value={address2}
          onChange={(e) => setField("address2", e.target.value)}
        />
      </FormField>

      <FormField>
        <Input
          type="text"
          placeholder="City"
          name="city"
          value={city}
          onChange={(e) => setField("city", e.target.value)}
          required
        />
        {errors?.city && <FieldError field="city" />}
      </FormField>

      <GridTwo>
        <FormField>
          <Select
            value={stateValue}
            name="state"
            onChange={(e) => setField("state", e.target.value)}
            required
          >
            <option value="" disabled hidden>
              State
            </option>
            {states.map((state) => (
              <option
                key={state.name}
                value={state.abbreviation}
              >{`${state.name}, ${state.abbreviation}`}</option>
            ))}
          </Select>
          {errors?.state && <FieldError field="state" />}
        </FormField>

        <FormField>
          <Input
            type="text"
            placeholder="Zip"
            name="zip"
            value={zip}
            onChange={(e) => setField("zip", e.target.value)}
            required
          />
          {errors?.zip && <FieldError field="zip" />}
        </FormField>
      </GridTwo>

      <SubmitButton />
    </FormContainer>
  );
}
