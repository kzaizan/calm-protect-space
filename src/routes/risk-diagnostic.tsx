import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/risk-diagnostic")({
  component: () => (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="mx-auto max-w-3xl px-6 py-32 lg:px-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">Diagnostic</span>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">Risk Diagnostic</h1>
        <p className="mt-6 text-muted-foreground">
          The interactive diagnostic will be available shortly. In the interim, please reach out to schedule a confidential consultation.
        </p>
      </section>
      <Footer />
    </div>
  ),
  head: () => ({ meta: [{ title: "Risk Diagnostic — Aegis Capital" }] }),
});
