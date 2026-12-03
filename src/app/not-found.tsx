import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="container pagina loja">
      <p className="loja-rotulo">Erro 404</p>
      <h1>Página não encontrada.</h1>
      <p className="loja-texto">O endereço pode ter mudado com a nova versão do portfólio.</p>
      <div className="loja-acoes">
        <Link className="btn btn-solid" href="/">
          Ir para o início
        </Link>
      </div>
    </div>
  );
}
