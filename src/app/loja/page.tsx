import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Loja · em breve",
  description: "A loja de Pedro Jorge Fernandes Medeiros está sendo reconstruída.",
};

export default function Loja() {
  return (
    <div className="container pagina loja">
      <p className="loja-rotulo">Loja</p>
      <h1>Em breve.</h1>
      <p className="loja-texto">
        Estou montando a loja do zero. Quando abrir, os materiais aparecem aqui com descrição, preço e forma de
        pagamento.
      </p>
      <div className="loja-acoes">
        <Link className="btn btn-solid" href="/">
          Voltar ao portfólio <IconArrowRight />
        </Link>
        <Link className="btn btn-outline" href="/#contato">
          Falar comigo
        </Link>
      </div>
    </div>
  );
}
