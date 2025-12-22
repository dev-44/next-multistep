import { useStepsStore } from "@/store/steps-store";
import { Chip, TextChip } from "./StatusChip.styles";

export default function StatusChip() {
  const inProgress = useStepsStore((s) => s.inProgress);
  const success = useStepsStore((s) => s.success);

  return (
    <Chip>
      <TextChip $inProgress={inProgress} $success={success}>
        {inProgress ? "In progress" : success ? "success" : "error"}
      </TextChip>
    </Chip>
  );
}
