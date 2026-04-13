export default function Home() {
  return (
    <div>
      <h1>Davi Pedrosa</h1>
      <p style={{ fontSize: "18px", color: "#94a3b8" }}>
        Estudante de Sistemas de Informação - CIn/UFPE
      </p>

      <section style={{ marginTop: "30px" }}>
        <h2>Sobre mim</h2>
        <p>
          Sou estudante do Centro de Informática (CIn/UFPE), com interesse em 
          desenvolvimento de software, tecnologia e análise de dados. 
          Tenho experiência com projetos em Python e JavaScript, além de atuação 
          profissional em marketing digital e prospecção.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>Interesses</h2>
        <ul>
          <li>Desenvolvimento Web</li>
          <li>Inteligência Artificial</li>
          <li>Análise de Dados</li>
          <li>Produto e Tecnologia</li>
        </ul>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>Contato</h2>
        <p>Email: davimpedrosa@gmail.com</p>
        <p>Telefone: (81) 99573-2291</p>

        <div style={{ marginTop: "10px" }}>
          <a href="https://github.com/davimpedrosa" target="_blank">
            GitHub
          </a>{" "}
          |{" "}
          <a href="https://linkedin.com/in/davipedrosa" target="_blank">
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}