import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServicePageProps {
  title: string;
  intro: string;
  description: string;
  scopeTitle: string;
  scope: string[];
  processTitle: string;
  process: string[];
  cta: string;
  back: string;
}

export function ServicePage(props: ServicePageProps) {
  return (
    <main className="min-h-screen py-20 md:py-28">
      <div className="container mx-auto max-w-5xl px-6 md:px-8">
        <Link href="/" className="text-sm font-medium text-primary hover:underline">
          ← {props.back}
        </Link>
        <div className="mt-8 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{props.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{props.intro}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-border/70 bg-card p-6 md:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold">{props.scopeTitle}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{props.description}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {props.scope.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                  <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-2xl border border-border/70 bg-muted/30 p-6 md:p-8 lg:col-span-5">
            <h2 className="text-xl font-bold">{props.processTitle}</h2>
            <ol className="mt-5 space-y-4">
              {props.process.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <Button asChild className="mt-7 w-full gap-2">
              <a
                href="https://wa.me/5534984081905?text=Ol%C3%A1%20Gadiego!%20Gostaria%20de%20saber%20mais%20sobre%20o%20desenvolvimento%20do%20meu%20site."
                target="_blank"
                rel="noopener noreferrer"
              >
                {props.cta}
                <ArrowRight size={16} />
              </a>
            </Button>
          </aside>
        </div>
      </div>
    </main>
  );
}
