"use client";

import { useContactStore } from "@/store/contact-store";
import { PhoneSelect } from "../PhoneSelect/indext";
import {
  FormContainer,
  FormField,
  GridTwo,
  Input,
  Label,
} from "./ContactForm.styles";
import { useStepsStore } from "@/store/steps-store";
// import { ContactDataType } from "@/types/contact-types";
import { useActionState, useEffect } from "react";
import { SubmitButton } from "../SubmitButton";
import { submitContactData } from "@/actions/submitContactData";
import { useRouter } from "next/navigation";

// type ContactFormProps = {
//   initialData: ContactDataType | null;
// };

export default function ContactForm() {
  const firstName = useContactStore((state) => state.firstName);
  const lastName = useContactStore((state) => state.lastName);
  const email = useContactStore((state) => state.email);

  const setField = useContactStore((state) => state.setField);
  const hydrate = useContactStore((state) => state.hydrate);
  const isHydrating = useContactStore((state) => state.isHydrating);
  const setIsHydrating = useContactStore((state) => state.setIsHydrating);
  const setError = useContactStore((state) => state.setError);
  const isHydrated = useContactStore((state) => state.isHydrated);

  const setCompletedStep = useStepsStore((state) => state.setCompletedStep);
  const isRedirecting = useStepsStore((s) => s.isRedirecting);

  const [state, formAction] = useActionState(submitContactData, {
    ok: false,
    errors: {},
  });

  const router = useRouter();

  // useEffect(() => {
  //   // Si no hay datos de cookies → seteamos el loading en false y se acaba el ciclo
  //   // if (!initialData) {
  //   //   setIsHydrating(false);
  //   //   return;
  //   // }

  //   // Si YA está hidratado → NO hidratamos de nuevo
  //   if (isHydrated) {
  //     setIsHydrating(false);
  //     return;
  //   }

  //   setIsHydrating(true);

  //   const unsubscribe = useContactStore.subscribe(
  //     (s) => s.isHydrated,
  //     () => {
  //       setIsHydrating(false);
  //       unsubscribe();
  //     }
  //   );

  //   // hydrate(initialData);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  useEffect(() => {
    if (!state.ok) {
      return;
    } else {
      setCompletedStep(2);
      router.push("/review");
    }
  }, [state.ok, setCompletedStep, router]);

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
          <Input
            type="text"
            placeholder="First Name"
            name="firstName"
            id="firstName"
            value={firstName}
            onChange={(e) => setField("firstName", e.target.value)}
            $error={false}
            required
          />

          <Input
            type="text"
            placeholder="Last Name"
            name="lastName"
            value={lastName}
            onChange={(e) => setField("lastName", e.target.value)}
            $error={false}
            required
          />
        </GridTwo>
      </FormField>

      {/* Email */}
      <FormField>
        <Label htmlFor="email">Email</Label>
        <Input
          type="email"
          placeholder="Contact Email"
          name="email"
          id="email"
          value={email}
          onChange={(e) => setField("email", e.target.value)}
          $error={false}
          required
        />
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
