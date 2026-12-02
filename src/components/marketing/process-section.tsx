"use client";

import { MessageSquareText, ListChecks, CalendarClock, Code2 } from "lucide-react";
import { useLocale } from "next-intl";

export function ProcessSection() {
  const locale = useLocale();
  const isEn = locale.toLowerCase().startsWith("en");
  const steps = isEn
    ? [
        ["Get in touch", "Tell me what you need and share references or available material."],
        ["Define the scope", "We discuss pages, features, content and technical requirements."],
        ["Confirm terms", "Scope, deadline and budget are agreed before development starts."],
        ["Development", "I build the project and keep the agreed communication during delivery."],
      ]
    : [
        ["Entre em contato", "Conte o que deseja desenvolver e envie referências ou materiais disponíveis."],
        ["Definimos o projeto", "Conversamos sobre páginas, funcionalidades, conteúdo e requisitos técnicos."],
        ["Confirmamos os termos", "Escopo, prazo e orçamento são definidos antes do início do desenvolvimento."],
        ["Desenvolvimento", "Eu desenvolvo o projeto e mantenho a comunicação combinada até a entrega."],
      ];
  const icons = [MessageSquareText, ListChecks, CalendarClock, Code2];

  return (
    <section id="como-funciona" className="border-t border-border/60 bg-muted/20 py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {isEn ? "How it works" : "Como funciona"}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            {isEn ? "A simple hiring process" : "Uma contratação direta"}
          </h2>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, description], index) => {
            const Icon = icons[index];
            return (
              <li key={title} className="relative rounded-2xl border border-border/70 bg-card p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={19} />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
