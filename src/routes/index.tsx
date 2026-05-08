import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartPulse, ShieldCheck, Building2, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useI18n } from "@/lib/i18n";
import { RiskDiagnostic } from "@/components/RiskDiagnostic";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aegis Capital — Strategic Wealth Protection" },
      {
        name: "description",
        content:
          "Independent multi-brand insurance advisory for individuals, families and corporations. Strategic wealth protection, life & savings, and corporate benefits.",
      },
    ],
  }),
});

const serviceIcons = [HeartPulse, ShieldCheck, Building2];

function Index() {
  const { t } = useI18n();
  const services = t.services.items.map((s, i) => ({ ...s, icon: serviceIcons[i] }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(var(--graphite) 1px, transparent 1px), linear-gradient(90deg, var(--graphite) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-10 lg:pb-32 lg:pt-28">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {t.hero.badge}
              </div>
              <h1 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
                {t.hero.title1}
                <br />
                {t.hero.title2}
                <span className="text-primary">{t.hero.titleHighlight}</span>
                <br />
                {t.hero.title3}
              </h1>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {t.hero.subtitle}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/risk-diagnostic"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:translate-y-[-1px] hover:shadow-lg"
                >
                  {t.hero.primaryCta}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {t.hero.secondaryCta}
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="flex h-full flex-col justify-end gap-8 border-l border-border pl-8">
                <Stat value={t.hero.stat1Value} label={t.hero.stat1Label} />
                <Stat value={t.hero.stat2Value} label={t.hero.stat2Label} />
                <Stat value={t.hero.stat3Value} label={t.hero.stat3Label} />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Strategic Risk Diagnostic */}
      <RiskDiagnostic />

      {/* Services */}
      <section id="services" className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                {t.services.eyebrow}
              </span>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                {t.services.title1}<br />{t.services.title2}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t.services.intro}
            </p>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.title}
                className="group relative flex flex-col bg-card p-8 transition-colors hover:bg-background lg:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {s.eyebrow}
                  </span>
                  <s.icon size={20} className="text-primary" strokeWidth={1.5} />
                </div>

                <h3 className="mt-12 text-2xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>

                <ul className="mt-8 space-y-2 border-t border-border pt-6 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-foreground/80">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/services"
                  className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-primary"
                >
                  {t.services.learnMore}
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach band */}
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              {t.approach.eyebrow}
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              {t.approach.title}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              {t.approach.body}
            </p>
            <Link
              to="/risk-diagnostic"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {t.approach.cta}
              <ArrowRight size={16} />
            </Link>
          </div>

          <ol className="space-y-8">
            {t.approach.steps.map(([title, body], i) => (
              <li key={title} className="grid grid-cols-[auto_1fr] gap-6 border-t border-border pt-8">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA band */}
      <section className="border-t border-border bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 lg:flex-row lg:items-center lg:px-10">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            {t.ctaBand.title}
          </h2>
          <Link
            to="/risk-diagnostic"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t.ctaBand.cta}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-4xl font-semibold tracking-tight">{value}</div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{label}</p>
    </div>
  );
}
