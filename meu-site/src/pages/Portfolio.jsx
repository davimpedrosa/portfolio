export default function Portfolio() {
  return (
    <div>
      <h1>Portfólio</h1>

      <div className="card">
        <h2>Recife de Memórias</h2>
        <p>
          Jogo sensorial que utiliza sons, botões físicos e um mapa para ensinar
          sobre locais históricos do Recife.
        </p>

        <p>
          <strong>Objetivo:</strong> Criar uma experiência interativa combinando
          software e hardware para aprendizado histórico.
        </p>

        <p>
          <strong>Tecnologias:</strong> Python, Arduino
        </p>

        <p>
          <strong>Disciplina:</strong> CAD
        </p>

        <a 
          href="https://github.com/davimpedrosa/Recife_de_Memorias" 
          target="_blank"
        >
          Ver repositório
        </a>
      </div>

      <div className="card">
        <h2>Vida Pet</h2>
        <p>
          Sistema de gerenciamento para pet shop, permitindo controle de serviços
          e organização de informações.
        </p>

        <p>
          <strong>Objetivo:</strong> Desenvolver uma solução para auxiliar na gestão
          de um pet shop.
        </p>

        <p>
          <strong>Disciplina:</strong> DS
        </p>

        <a 
          href="https://github.com/davimpedrosa/Vida-pet" 
          target="_blank"
        >
          Ver repositório
        </a>
      </div>
    </div>
  );
}