import { useFormStatus } from "react-dom";
import { ButtonPrimary } from "./SubmitButton.styles";

export default function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <ButtonPrimary type="submit" disabled={pending}>
      {pending ? "Processing..." : "Continue →"}
    </ButtonPrimary>
  );
}
