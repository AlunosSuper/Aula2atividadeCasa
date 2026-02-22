import { Titulo } from "./componentes/Titulo";
import { Campo } from "./componentes/Campo";
import { Conteudo } from "./componentes/Conteudo";

import evento1 from "./assets/gremio.png";
import evento2 from "./assets/edfisica.jpg";
import evento3 from "./assets/artes.jpg";

export function Rotas() {
  return (
    <>
      <Titulo nome="Agenda de Eventos da Escola" />

      <Campo>
        <Conteudo
          foto={evento1}
          nome="@grêmio_estudantil"
          descricao="Feira de Ciências — sexta, 15h. Exposições e experiências em sala multiuso."
        />

        <Conteudo
          foto={evento2}
          nome="@ed_fisica"
          descricao="Campeonato Interclasses — sábado, 9h. Quadra principal e campo externo."
        />

        <Conteudo
          foto={evento3}
          nome="@artes"
          descricao="Mostra Cultural — domingo, 10h. Apresentações, oficinas e painéis."
        />
      </Campo>
    </>
  );
}