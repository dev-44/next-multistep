import styled from "styled-components";

export const Container = styled.div<{ $error: boolean }>`
  display: flex;
  width: 410px;
  /* height: 64px; */
  border: 1px solid ${({ $error }) => ($error ? "#EF4444" : "#008000")};
  border-radius: 8px;
  background-color: ${({ $error }) => ($error ? "#EF444414" : "#00800014")};
  margin-top: 1rem;
  justify-content: center;
  align-items: center;
  padding: 8px;
`;

export const Text = styled.span<{ $error: boolean }>`
  font-weight: 400px;
  font-size: 18px;
  line-height: 20px;
  color: ${({ $error }) => ($error ? "#EF4444" : "#008000")};
`;
