import styled from "styled-components";

const ModeloCampo = styled.div`
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;

  /* toque sutil no hover do container (opcional) */
  transition: box-shadow 0.15s ease;
  &:hover {
    box-shadow: 0 2px 10px rgba(0,0,0,0.04);
  }
`;

export function Campo({ children }) {
  return <ModeloCampo>{children}</ModeloCampo>;
}
