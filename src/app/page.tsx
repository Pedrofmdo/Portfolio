import { Hero } from "@/components/Hero";
import { Projetos } from "@/components/Projetos";
import { Experiencia } from "@/components/Experiencia";
import { Tecnologias } from "@/components/Tecnologias";
import { Certificados } from "@/components/Certificados";
import { Curriculos } from "@/components/Curriculos";
import { Contato } from "@/components/Contato";

export default function Home() {
  return (
    <>
      <Hero />
      <Projetos />
      <Experiencia />
      <Tecnologias />
      <Certificados />
      <Curriculos />
      <Contato />
    </>
  );
}
