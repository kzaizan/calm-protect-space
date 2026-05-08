import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/corporate")({
  component: () => (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">Corporate</span>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">Corporate benefits</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">Group life and medical programs. Detail coming soon.</p>
      </section>
      <Footer />
    </div>
  ),
  head: () => ({ meta: [{ title: "Corporate — Aegis Capital" }] }),
});
