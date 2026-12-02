"use client";

import Link from "next/link";
import {
  Building2,
  LayoutTemplate,
  BriefcaseBusiness,
  ShoppingBag,
  FileText,
  PanelsTopLeft,
  Database,
  ArrowRight,
} from "lucide-react";
import { useLocale } from "next-intl";

export function ServicesSection() {
  const locale = useLocale();
  const isEn = locale.toLowerCase().startsWith("en");

  const services = [
    {
      icon: Building2,
      title: isEn ? "Institutional websites" : "Sites institucionais",
      description: isEn
        ? "Clear presentation of a company, professional, service or organization."
        : "Apresentação clara de empresas, profissionais, serviços ou organizações.",
      href: "/sites-institucionais",
    },
    {
      icon: LayoutTemplate,
      title: isEn ? "Landing pages" : "Landing pages",
      description: isEn
        ? "Focused pages for campaigns, products, events or specific requests."
        : "Páginas focadas em campanhas, produtos, eventos ou solicitações específicas.",
      href: "/landing-pages",
    },
    {
      icon: BriefcaseBusiness,
      title: isEn ? "Professional portfolios" : "Portfolios profissionais",
      description: isEn
        ? "Professional websites for presenting work, experience and credentials."
        : "Sites para apresentar trabalhos, experiência e credenciais profissionais.",
      href: "/portfolios",
    },
    {
      icon: ShoppingBag,
      title: isEn ? "Online stores and catalogs" : "Lojas virtuais e catálogos",
      description: isEn
        ? "Product, catalog and sales interfaces tailored to the required features."
        : "Interfaces para produtos, catálogos e vendas conforme as funcionalidades necessárias.",
      href: "/lojas-virtuais",
    },
    {
      icon: FileText,
      title: isEn ? "Blogs and content portals" : "Blogs e portais de conteúdo",
      description: isEn
        ? "Organized publishing platforms for articles and recurring content."
        : "Plataformas organizadas para artigos e publicação contínua de conteúdo.",
      href: "/desenvolvimento-web",
    },
    {
      icon: PanelsTopLeft,
      title: isEn ? "Web platforms" : "Plataformas web",
      description: isEn
        ? "Custom web systems, dashboards and administrative areas."
        : "Sistemas web personalizados, painéis e áreas administrativas.",
      href: "/desenvolvimento-web",
    },
    {
      icon: Database,
      title: isEn ? "Authentication and integrations" : "Autenticação e integrações",
      description: isEn
        ? "Login areas and integrations with APIs and external services."
        : "Áreas de acesso e integrações com APIs e serviços externos.",
      href: "/desenvolvimento-web",
    },
  ];

  return (
    <section id="servicos" className="border-t border-border/60 py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {isEn ? "What I develop" : "O que desenvolvo"}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            {isEn ? "Websites and web projects" : "Sites e projetos web"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {isEn
              ? "The scope is defined by the project: structure, design, pages and functionalities can be planned together."
              : "O projeto é definido a partir da necessidade: estrutura, layout, páginas e funcionalidades são planejados conforme o que precisa ser desenvolvido."}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-2xl border border-border/70 bg-card p-6 transition hover:border-primary/40 hover:shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={21} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  {isEn ? "View service" : "Ver serviço"}
                  <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
