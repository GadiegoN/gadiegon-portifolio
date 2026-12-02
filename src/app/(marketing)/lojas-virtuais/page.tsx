import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { ServicePage } from "@/components/marketing/service-page";

export const metadata: Metadata = {
  title: "Criação de Lojas Virtuais e Catálogos | Gadiego Nogueira",
  description: "Desenvolvimento de lojas virtuais, catálogos online e interfaces de apresentação de produtos.",
  alternates: { canonical: "https://www.gadiegon.com/lojas-virtuais" },
};

export default async function Page() {
  const isEn = (await getLocale()).toLowerCase().startsWith("en");
  return <ServicePage
    title={isEn ? "Online stores and catalogs" : "Lojas virtuais e catálogos"}
    intro={isEn ? "Product interfaces planned according to the catalog and purchasing workflow." : "Interfaces para produtos planejadas conforme o catálogo e o fluxo de venda ou contato."}
    scopeTitle={isEn ? "Possible features" : "Funcionalidades possíveis"}
    description={isEn ? "Integrations and checkout options are defined based on available services and project requirements." : "Integrações e opções de compra são definidas conforme os serviços disponíveis e os requisitos do projeto."}
    scope={isEn ? ["Product catalog", "Categories and filters", "Product pages", "Cart or inquiry flow", "Payment integration", "Administrative area"] : ["Catálogo de produtos", "Categorias e filtros", "Páginas de produto", "Carrinho ou solicitação", "Integração de pagamento", "Área administrativa"]}
    processTitle={isEn ? "Development" : "Desenvolvimento"}
    process={isEn ? ["Describe catalog and products", "Map product and checkout flow", "Approve scope and integrations", "Build and validate"] : ["Descreva catálogo e produtos", "Mapeamos o fluxo de compra", "Aprovamos escopo e integrações", "Desenvolvemos e validamos"]}
    cta={isEn ? "Discuss an online store" : "Conversar sobre uma loja"}
    back={isEn ? "Back to home" : "Voltar para o início"}
  />;
}
