import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { ServicePage } from "@/components/marketing/service-page";

export const metadata: Metadata = {
  title: "Criação de Landing Pages | Gadiego Nogueira",
  description: "Criação de landing pages objetivas para produtos, serviços, campanhas e solicitações específicas.",
  alternates: { canonical: "https://www.gadiegon.com/landing-pages" },
};

export default async function Page() {
  const isEn = (await getLocale()).toLowerCase().startsWith("en");
  return <ServicePage
    title={isEn ? "Landing page creation" : "Criação de landing pages"}
    intro={isEn ? "Focused pages with clear content and a direct path to contact." : "Páginas focadas em apresentar uma oferta, produto ou serviço com conteúdo claro e contato direto."}
    scopeTitle={isEn ? "Typical structure" : "Estrutura possível"}
    description={isEn ? "Each section is created according to the information that needs to be presented." : "Cada seção é criada conforme as informações que precisam ser apresentadas."}
    scope={isEn ? ["Specific offer", "Benefits and details", "Real project images", "Contact actions", "Responsive layout", "Page integration"] : ["Oferta específica", "Benefícios e detalhes", "Imagens reais do projeto", "Chamadas de contato", "Layout responsivo", "Integrações da página"]}
    processTitle={isEn ? "Development" : "Desenvolvimento"}
    process={isEn ? ["Send the objective and content", "Approve the page structure", "Agree on deadline and scope", "Develop and publish"] : ["Envie objetivo e conteúdo", "Aprovamos a estrutura", "Definimos prazo e escopo", "Desenvolvemos e publicamos"]}
    cta={isEn ? "Request a landing page" : "Solicitar uma landing page"}
    back={isEn ? "Back to home" : "Voltar para o início"}
  />;
}
