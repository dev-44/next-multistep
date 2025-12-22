import Link from "next/link";
import styled from "styled-components";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 410px;
  /* height: 502px; */
`;

export const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Title = styled.span`
  font-weight: 500;
  font-size: 18px;
  color: #404d61;
  line-height: 24px;
`;

export const EditLink = styled(Link)`
  font-weight: 500;
  font-size: 14px;
  line-height: 24px;
  color: #4a3aff;

  &:visited {
    color: #4a3aff; /* <--- evita color de link visitado */
  }
`;

export const FieldName = styled.span`
  font-weight: 500;
  font-size: 18px;
  color: #757d8a;
  line-height: 40px;
`;

export const Data = styled.span`
  font-weight: 500;
  font-size: 18px;
  color: #404d61;
  line-height: 40px;
`;

export const GridTwoTitle = styled.div`
  display: grid;
  grid-template-columns: 176px 2fr;
  gap: 12px;
`;

export const GridTwoBody = styled.div`
  display: grid;
  grid-template-columns: 137px 1fr;
  gap: 12px;
`;

export const AddressData = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ButtonPrimary = styled.button`
  margin-top: 12px;
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: none;
  background: #4f46e5;
  color: white;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: #4338ca;
  }
`;
