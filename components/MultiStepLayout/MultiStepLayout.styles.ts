import styled from "styled-components";

export const LayoutWrapper = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px;

  @media (min-width: 1024px) {
    padding: 32px;
    gap: 48px;
  }
`;

export const SidebarWrapper = styled.aside`
  display: flex;
  flex-direction: column;
  width: 33px; /* Mobile: sidebar delgado */
  margin: 0 32px 0 8px;

  @media (min-width: 768px) {
    width: 200px; /* Desktop: sidebar completo */
  }
`;

export const FormWrapper = styled.div`
  width: 410px;
  max-width: 600px;
`;
