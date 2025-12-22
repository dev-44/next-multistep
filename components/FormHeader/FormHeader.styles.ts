import styled from "styled-components";

export const Header = styled.header`
  display: grid;
  grid-template-columns: auto auto;
  width: 100%;
  margin: 0 40px;
  justify-content: flex-start;
  align-items: center;

  @media (min-width: 768px) {
    grid-template-columns: 0.2fr 1fr;
  }
`;

export const Title = styled.h2`
  font-weight: 500;
  font-size: 16px;
  line-height: 40px;
  color: #000;
  width: 100%;
`;

export const Separator = styled.div`
  width: 100%;
  border-bottom: 1px solid #eceeeb;
`;
