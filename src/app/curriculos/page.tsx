import type { Metadata } from "next";
import { ResumeViewer } from "@/components/ResumeViewer";

export const metadata: Metadata = {
  title: "Currículos",
  description: "Os dois currículos de Pedro Jorge Fernandes Medeiros: Desenvolvedor Full Stack Júnior e Suporte de TI Júnior.",
};

export default function PaginaCurriculos() {
  return (
    <div className="container pagina">
      <div className="section-head">
        <h1>Currículos</h1>
        <p className="section-lede">
          O mesmo histórico em duas versões. Escolha a que combina com a vaga, veja aqui mesmo ou baixe o PDF.
        </p>
      </div>
      <ResumeViewer />
    </div>
  );
}
