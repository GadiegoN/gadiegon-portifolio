import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { ServicePage } from "@/components/marketing/service-page";

export const metadata: Metadata = {
  title: "Criação de Portfólios Profissionais | Gadiego Nogueira",
  description: "Criação de portfólios profissionais para apresentar trabalhos, experiência e informações de contato.",
  alternates: { canonical: "https://www.gadiegon.com/portfolios" },
};

export default async function Page() {
  const isEn = (await getLocale()).toLowerCase().startsWith("en");
  return <ServicePage
    title={isEn ? "Professional portfolio websites" : "Criação de portfólios profissionais"}
    intro={isEn ? "Portfolio sites organized around real work, services and contact information." : "Sites de portfólio organizados em torno de trabalhos reais, serviços e informações de contato."}
    scopeTitle={isEn ? "Portfolio content" : "Conteúdo do portfólio"}
    description={isEn ? "The page structure presents the information clearly without invented claims." : "A estrutura apresenta as informações de forma clara, sem dados ou resultados inventados."}
    scope={isEn ? ["Professional presentation", "Project gallery", "Project descriptions", "Technologies used", "Work samples", "Contact actions"] : ["Apresentação profissional", "Galeria de projetos", "Descrição dos trabalhos", "Tecnologias utilizadas", "Amostras do trabalho", "Chamadas de contato"]}
    processTitle={isEn ? "Development" : "Desenvolvimento"}
    process={isEn ? ["Send portfolio material", "Approve structure and visual direction", "Confirm scope and deadline", "Build and deliver"] : ["Envie o material do portfólio", "Aprovamos estrutura e direção visual", "Confirmamos escopo e prazo", "Desenvolvemos e entregamos"]}
    cta={isEn ? "Request a portfolio" : "Solicitar um portfólio"}
    back={isEn ? "Back to home" : "Voltar para o início"}
  />;
}
