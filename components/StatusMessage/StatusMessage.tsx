import { Container, Text } from "./StatusMessage.styles";

type StatusMessageProps = {
  message: string | null;
  error: boolean;
};

export default function StatusMessage({ message, error }: StatusMessageProps) {
  if (!message) return null;

  return (
    <Container $error={error}>
      <Text $error={error}>{message}</Text>
    </Container>
  );
}
