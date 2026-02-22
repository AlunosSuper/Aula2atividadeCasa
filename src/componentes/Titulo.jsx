import styled from "styled-components";

const ModeloTitulo = styled.h1`
  font-size: 32px;
  text-align: center;
  padding: 16px 0 20px;
  color: var(--brand);
  font-weight: 800;
`;

export function Titulo({ nome }) {
  return <ModeloTitulo>{nome}</ModeloTitulo>;
}