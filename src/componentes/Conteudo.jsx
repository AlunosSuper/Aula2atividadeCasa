import styled from "styled-components";

const ModeloConteudo = styled.div`
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  margin: 12px 4px;

  /* Efeito hover simples e agradável */
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 18px rgba(0,0,0,0.10);
    border-color: #d1d5db;
  }
`;

const ConteudoTopo = styled.div`
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 12px;
  align-items: center;
`;

const Capa = styled.img`
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--border);
`;

const Nome = styled.div`
  color: var(--brand);
  font-weight: 700;
`;

const Descricao = styled.p`
  margin-top: 12px;
  color: var(--muted);
  text-align: justify;
`;

export function Conteudo({ foto, nome, descricao }) {
  return (
    <ModeloConteudo>
      <ConteudoTopo>
        <Capa src={foto} alt="capa do evento" />
        <Nome>{nome}</Nome>
      </ConteudoTopo>

      <Descricao>{descricao}</Descricao>
    </ModeloConteudo>
  );
}