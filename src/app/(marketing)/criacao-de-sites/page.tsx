import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { ServicePage } from "@/components/marketing/service-page";

export const metadata: Metadata = {
  title: "Criação de Sites | Gadiego Nogueira",
  description: "Criação de sites personalizados, responsivos e preparados para apresentar projetos, serviços e produtos.",
  alternates: { canonical: "https://www.gadiegon.com/criacao-de-sites" },
};

export default async function Page() {
  const isEn = (await getLocale()).toLowerCase().startsWith("en");
  return (
    <ServicePage
      title={isEn ? "Website creation" : "Criação de sites"}
      intro={isEn ? "Custom website development based on the content and functionality the project needs." : "Desenvolvimento de sites personalizados conforme o conteúdo e as funcionalidades que o projeto precisa."}
      scopeTitle={isEn ? "Project scope" : "Escopo do projeto"}
      description={isEn ? "Pages and features are defined together according to the project." : "Páginas e funcionalidades são definidas em conjunto, de acordo com a necessidade real do projeto."}
      scope={isEn ? ["Responsive layouts", "Semantic structure", "Content organization", "Contact forms", "Custom sections", "Technical optimization"] : ["Layout responsivo", "Estrutura semântica", "Organização de conteúdo", "Formulários de contato", "Seções personalizadas", "Otimização técnica"]}
      processTitle={isEn ? "Next steps" : "Próximos passos"}
      process={isEn ? ["Send the project brief", "Review structure and features", "Agree on scope and deadline", "Start development"] : ["Envie as informações do projeto", "Definimos estrutura e funcionalidades", "Aprovamos escopo e prazo", "Iniciamos o desenvolvimento"]}
      cta={isEn ? "Request a quote" : "Solicitar orçamento"}
      back={isEn ? "Back to home" : "Voltar para o início"}
    />
  );
}
