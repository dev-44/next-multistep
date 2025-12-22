import styled from "styled-components";

export const Chip = styled.div`
  display: flex;
  width: 75px;
  height: 18px;
  border-radius: 10px;
  padding: 3px;
  background-color: rgba(128, 128, 128, 0.08);
  justify-content: center;
  align-items: center;
  margin-left: 10px;
`;

export const TextChip = styled.span<{
  $inProgress: boolean;
  $success: boolean;
}>`
  font-weight: 400;
  font-size: 12px;
  line-height: 24px;
  color: ${({ $inProgress, $success }) =>
    $inProgress ? "#ffa500" : $success ? "#008000" : "#FF0000"};
`;
