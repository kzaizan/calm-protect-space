import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useI18n } from "@/lib/i18n";

function DiagnosticPage() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="mx-auto max-w-3xl px-6 py-32 lg:px-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">{t.stub.diagnosticEyebrow}</span>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">{t.stub.diagnosticTitle}</h1>
        <p className="mt-6 text-muted-foreground">{t.stub.diagnosticBody}</p>
      </section>
      <Footer />
    </div>
  );
}

export const Route = createFileRoute("/risk-diagnostic")({
  component: DiagnosticPage,
  head: () => ({ meta: [{ title: "Risk Diagnostic — Aegis Capital" }] }),
});
