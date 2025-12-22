import styled from "styled-components";

export const Wrapper = styled.div<{ $error?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 10px 14px;
  border: 1px solid ${({ $error }) => ($error ? "#dc2626" : "#e5e7eb")};
  border-radius: 6px;
  background: white;

  &:focus-within {
    border-color: ${({ $error }) => ($error ? "#dc2626" : "#4f46e5")};
    box-shadow: ${({ $error }) =>
      $error ? "0 0 0 1px #dc2626" : "0 0 0 1px #4f46e5"};
  }
`;

export const Flag = styled.img`
  width: 24px;
  height: 16px;
  object-fit: cover;
  border-radius: 2px;
  border: 1px solid #ddd;
  flex-shrink: 0;
`;

export const PrefixContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  flex-shrink: 0;
`;

export const PrefixText = styled.span`
  font-size: 14px;
  color: #000;
`;

export const Caret = styled.span`
  font-size: 10px;
  opacity: 0.7;
  margin-top: 2px;
  pointer-events: none;
`;

export const PhoneInput = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #000;

  &:focus {
    outline: none;
  }
`;

/* DROPDOWN */
export const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  max-height: 260px;
  overflow-y: auto;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  z-index: 20;
`;

export const Option = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  cursor: pointer;

  img {
    width: 20px;
    height: 14px;
    border-radius: 2px;
    object-fit: cover;
    border: 1px solid #ddd;
  }

  span {
    font-size: 14px;
    color: #111;
  }

  &:hover {
    background: #f3f4f6;
  }
`;
