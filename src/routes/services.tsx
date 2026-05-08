import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useI18n } from "@/lib/i18n";

function ServicesPage() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">{t.nav.services}</span>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">{t.stub.servicesTitle}</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">{t.stub.servicesBody}</p>
      </section>
      <Footer />
    </div>
  );
}

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({ meta: [{ title: "Services — Aegis Capital" }] }),
});
