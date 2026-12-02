import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { ServicePage } from "@/components/marketing/service-page";

export const metadata: Metadata = {
  title: "Criação de Sites Institucionais | Gadiego Nogueira",
  description: "Desenvolvimento de sites institucionais para apresentar empresas, profissionais e organizações.",
  alternates: { canonical: "https://www.gadiegon.com/sites-institucionais" },
};

export default async function Page() {
  const isEn = (await getLocale()).toLowerCase().startsWith("en");
  return <ServicePage
    title={isEn ? "Institutional website development" : "Criação de sites institucionais"}
    intro={isEn ? "Websites that organize information about services, experience and contact options." : "Sites que organizam informações sobre serviços, experiência e formas de contato."}
    scopeTitle={isEn ? "Possible pages" : "Páginas possíveis"}
    description={isEn ? "The exact structure depends on the organization and the content available." : "A estrutura exata depende da organização e do conteúdo disponível."}
    scope={isEn ? ["Home page", "About page", "Services", "Project gallery", "Blog or news", "Contact page"] : ["Página inicial", "Sobre", "Serviços", "Galeria de projetos", "Blog ou notícias", "Página de contato"]}
    processTitle={isEn ? "Hiring process" : "Como contratar"}
    process={isEn ? ["Share organization and content", "Approve information architecture", "Set scope and delivery date", "Start implementation"] : ["Envie a organização e o conteúdo", "Aprovamos a arquitetura", "Definimos escopo e entrega", "Iniciamos a implementação"]}
    cta={isEn ? "Request an institutional website" : "Solicitar um site institucional"}
    back={isEn ? "Back to home" : "Voltar para o início"}
  />;
}
