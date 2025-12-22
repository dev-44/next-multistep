"use client";

import { useContactStore } from "@/store/contact-store";
import { PhoneSelect } from "../PhoneSelect/indext";
import {
  FieldAndError,
  FormContainer,
  FormField,
  GridTwo,
  Input,
  Label,
} from "./ContactForm.styles";
import { useStepsStore } from "@/store/steps-store";
import { useActionState, useEffect } from "react";
import { SubmitButton } from "../SubmitButton";
import { submitContactData } from "@/actions/submitContactData";
import { useRouter } from "next/navigation";
import { ContactDataType } from "@/types/contact-types";
import { FieldError } from "../FieldError";

export default function ContactForm() {
  const firstName = useContactStore((state) => state.firstName);
  const lastName = useContactStore((state) => state.lastName);
  const email = useContactStore((state) => state.email);
  const errors = useContactStore((state) => state.errors);

  const setField = useContactStore((state) => state.setField);
  const isHydrating = useContactStore((state) => state.isHydrating);
  const setError = useContactStore((state) => state.setError);

  const setCompletedStep = useStepsStore((state) => state.setCompletedStep);
  const isRedirecting = useStepsStore((s) => s.isRedirecting);

  const [state, formAction] = useActionState(submitContactData, {
    ok: false,
    errors: {},
  });

  const router = useRouter();

  useEffect(() => {
    if (!state.ok) {
      return;
    } else {
      setCompletedStep(2);
      router.push("/review");
    }
  }, [state.ok, setCompletedStep, router]);

  useEffect(() => {
    if (state?.errors) {
      Object.entries(state.errors).forEach(([field, message]) => {
        setError(field as keyof ContactDataType, message as string);
      });
    }
  }, [state.errors, setError]);

  if (isHydrating || isRedirecting) {
    return <div style={{ padding: "2rem", textAlign: "center" }}>Loading…</div>;
  }

  return (
    <FormContainer action={formAction}>
      {/* First and Last Name */}
      <FormField>
        <Label htmlFor="firstName" className="row-label">
          Name
        </Label>
        <GridTwo>
          <FieldAndError>
            <Input
              type="text"
              placeholder="First Name"
              name="firstName"
              id="firstName"
              value={firstName}
              onChange={(e) => setField("firstName", e.target.value)}
              $error={!!errors?.firstName}
            />
            {errors?.firstName && (
              <FieldError errors={errors} field="firstName" />
            )}
          </FieldAndError>

          <FieldAndError>
            <Input
              type="text"
              placeholder="Last Name"
              name="lastName"
              value={lastName}
              onChange={(e) => setField("lastName", e.target.value)}
              $error={!!errors?.lastName}
            />
            {errors?.lastName && (
              <FieldError errors={errors} field="lastName" />
            )}
          </FieldAndError>
        </GridTwo>
      </FormField>

      {/* Email */}
      <FormField>
        <Label htmlFor="email">Email</Label>
        <Input
          type="text"
          placeholder="Contact Email"
          name="email"
          id="email"
          value={email}
          onChange={(e) => setField("email", e.target.value)}
          $error={!!errors?.email}
        />
        {errors?.email && <FieldError errors={errors} field="email" />}
      </FormField>

      {/* Phone */}
      <FormField>
        <Label htmlFor="phone">Phone</Label>
        <PhoneSelect />
      </FormField>

      <SubmitButton />
    </FormContainer>
  );
}
