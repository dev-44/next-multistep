import styled from "styled-components";

export const LayoutWrapper = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  width: 100%;
  padding: 24px 6px;

  @media (min-width: 768px) {
    grid-template-columns: 0.2fr 1fr;
  }
`;

export const SidebarWrapper = styled.aside`
  display: flex;
  flex-direction: column;
  width: 33px; /* Mobile: sidebar delgado */
  margin-right: 10px;

  @media (min-width: 768px) {
    padding: 0 30px;
    width: 200px; /* Desktop: sidebar completo */
  }
`;

export const FormWrapper = styled.div`
  @media (min-width: 420px) {
    max-width: 410px;
  }
`;
