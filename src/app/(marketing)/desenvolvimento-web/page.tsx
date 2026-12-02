import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { ServicePage } from "@/components/marketing/service-page";

export const metadata: Metadata = {
  title: "Desenvolvimento Web | Gadiego Nogueira",
  description: "Desenvolvimento web de sistemas, plataformas, áreas administrativas, autenticação e integrações.",
  alternates: { canonical: "https://www.gadiegon.com/desenvolvimento-web" },
};

export default async function Page() {
  const isEn = (await getLocale()).toLowerCase().startsWith("en");
  return <ServicePage
    title={isEn ? "Web development" : "Desenvolvimento web"}
    intro={isEn ? "Web interfaces and applications developed for specific workflows and features." : "Interfaces e aplicações web desenvolvidas para fluxos e funcionalidades específicas."}
    scopeTitle={isEn ? "What can be developed" : "O que pode ser desenvolvido"}
    description={isEn ? "The application structure is planned around real requirements." : "A estrutura da aplicação é planejada a partir dos requisitos reais do projeto."}
    scope={isEn ? ["Web applications", "Administrative areas", "Authentication", "Dashboards", "API integrations", "Responsive interfaces"] : ["Aplicações web", "Áreas administrativas", "Autenticação", "Painéis", "Integrações com APIs", "Interfaces responsivas"]}
    processTitle={isEn ? "Project flow" : "Fluxo do projeto"}
    process={isEn ? ["Describe the workflow", "Map pages and features", "Approve scope and deadline", "Build and validate"] : ["Descreva o fluxo necessário", "Mapeamos páginas e funcionalidades", "Aprovamos escopo e prazo", "Desenvolvemos e validamos"]}
    cta={isEn ? "Discuss a project" : "Conversar sobre o projeto"}
    back={isEn ? "Back to home" : "Voltar para o início"}
  />;
}
