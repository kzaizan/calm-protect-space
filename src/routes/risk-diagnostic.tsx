import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RiskDiagnostic } from "@/components/RiskDiagnostic";

function DiagnosticPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <RiskDiagnostic />
      <Footer />
    </div>
  );
}

export const Route = createFileRoute("/risk-diagnostic")({
  component: DiagnosticPage,
  head: () => ({ meta: [{ title: "Risk Diagnostic — Aegis Capital" }] }),
});
