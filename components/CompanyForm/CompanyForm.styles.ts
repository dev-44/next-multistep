import styled from "styled-components";

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const SectionTitle = styled.h2`
  font-size: 16px;
  font-weight: 500;
  color: #111827;
  margin-top: 8px;
`;

export const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 14px;
  color: #111827;
  font-weight: 500;
`;

export const Input = styled.input<{ $error?: boolean }>`
  width: 100%;
  box-sizing: border-box;
  padding: 10px 14px;
  border-radius: 6px;
  border: 1px solid ${({ $error }) => ($error ? "#dc2626" : "#e5e7eb")};
  background: white;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: ${({ $error }) => ($error ? "#dc2626" : "#4f46e5")};
    box-shadow: ${({ $error }) =>
      $error ? "0 0 0 1px #dc2626" : "0 0 0 1px #4f46e5"};
  }
`;

export const Select = styled.select<{ $error?: boolean }>`
  width: 100%;
  box-sizing: border-box;
  padding: 10px 14px;
  border-radius: 6px;
  border: 1px solid ${({ $error }) => ($error ? "#dc2626" : "#e5e7eb")};
  background: white;
  font-size: 14px;
  color: #000;

  &:invalid {
    color: #757d8a; //placeholder
  }

  &:focus {
    outline: none;
    border-color: ${({ $error }) => ($error ? "#dc2626" : "#4f46e5")};
    box-shadow: ${({ $error }) =>
      $error ? "0 0 0 1px #dc2626" : "0 0 0 1px #4f46e5"};
  }

  option {
    color: #000;
  }
`;

export const GridTwo = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;
