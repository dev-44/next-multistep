import Link from "next/link";
import styled from "styled-components";

export const SidebarContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Step = styled(Link)<{ $active?: boolean; $disabled: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none; /* <--- evita el subrayado */
  color: inherit; /* <--- evita azul / violeta */

  &:visited {
    color: inherit; /* <--- evita color de link visitado */
  }

  .number {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: ${({ $active }) => ($active ? "#4F46E5" : "#EEE")};
    color: ${({ $active }) => ($active ? "white" : "#333")};
    font-weight: 600;
  }

  .label {
    display: none;

    @media (min-width: 768px) {
      display: block; /* Desktop: mostrar label */
      font-size: 14px;
    }
  }

  pointer-events: ${({ $disabled }) => ($disabled ? "none" : "auto")};
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
`;
