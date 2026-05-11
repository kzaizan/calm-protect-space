import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "es";

type Dict = typeof en;

const en = {
  nav: {
    home: "Home",
    services: "Services",
    corporate: "Corporate",
    diagnostic: "Risk Diagnostic",
    cta: "Schedule Consultation",
    toggleMenu: "Toggle menu",
  },
  hero: {
    badge: "Independent Multi-Brand Advisory",
    title1: "Strategic Wealth",
    title2: "Protection,",
    titleHighlight: " engineered",
    title3: "with discretion.",
    subtitle:
      "We curate insurance and savings instruments from leading carriers into a single, coherent strategy — built to preserve capital, protect families, and underwrite your long-term ambitions.",
    primaryCta: "Start Risk Diagnostic",
    secondaryCta: "Explore Services",
    stat1Value: "14+",
    stat1Label: "Carrier partnerships across health, life and corporate lines",
    stat2Value: "A−",
    stat2Label: "Average financial strength of partner carriers",
    stat3Value: "100%",
    stat3Label: "Independent advisory — no exclusivity, no captives",
  },
  services: {
    eyebrow: "Practice Areas",
    title1: "Three disciplines.",
    title2: "One strategy.",
    intro:
      "Every mandate begins with a structured diagnostic. Coverage is proposed only after we understand the balance sheet behind it.",
    learnMore: "Learn more",
    items: [
      {
        eyebrow: "01 — Health",
        title: "Major Medical Expenses",
        description:
          "Comprehensive medical coverage for individuals and families, structured around private hospital networks and international care options.",
        points: ["Individual & family plans", "Private hospital networks", "International coverage"],
      },
      {
        eyebrow: "02 — Wealth",
        title: "Life & Savings",
        description:
          "Wealth shielding instruments combining life protection with long-term capital accumulation, succession planning and tax efficiency.",
        points: ["Whole & term life", "Capital accumulation", "Succession planning"],
      },
      {
        eyebrow: "03 — Corporate",
        title: "Corporate Benefits",
        description:
          "Group life and medical programs designed to attract and retain talent, with administration tailored to your organization's structure.",
        points: ["Group life", "Group medical", "Executive plans"],
      },
    ],
  },
  approach: {
    eyebrow: "The Approach",
    title: "Advisory before product.",
    body: "We are not tied to any single carrier. Our role is to model your exposure, benchmark the market, and structure coverage that aligns with your wealth strategy — not the commission grid.",
    cta: "Begin a confidential diagnostic",
    steps: [
      ["Diagnostic", "Structured interview to map exposure across health, life, and enterprise."],
      ["Architecture", "Multi-carrier proposal benchmarked on coverage, pricing and solvency."],
      ["Stewardship", "Annual reviews, claims advocacy, and renegotiation as your situation evolves."],
    ] as [string, string][],
  },
  ctaBand: {
    title: "Find out where your protection strategy stands today.",
    cta: "Start Risk Diagnostic",
  },
  footer: {
    tagline: "Independent insurance advisory for individuals, families and corporations.",
    practiceAreas: "Practice Areas",
    practiceList: ["Major Medical Expenses", "Life & Savings", "Corporate Benefits"],
    credentials: "Credentials",
    credentialsList: [
      "Licensed Insurance Agent No. [XXXXX]",
      "Registered with [Regulatory Authority]",
      "Member, [Professional Association]",
      "E&O Insurance Coverage",
    ],
    office: "Office",
    officeList: ["[Street Address]", "[City, ZIP]", "contact@[domain].com", "+[Country] [Phone]"],
    disclosure:
      "Disclosure: This site is operated by an independent insurance intermediary authorized to distribute products from multiple licensed carriers. Information presented is for general guidance only and does not constitute a binding offer of coverage. Policy issuance, terms, exclusions and pricing are determined by each carrier in accordance with applicable regulation. All consultations are confidential.",
    rights: "All rights reserved.",
    legal: ["Privacy Notice", "Terms of Service", "Conflicts of Interest Policy", "Complaints Procedure"],
  },
  stub: {
    servicesTitle: "Practice areas",
    servicesBody: "Detailed breakdown coming soon.",
    corporateEyebrow: "Corporate",
    corporateTitle: "Corporate benefits",
    corporateBody: "Group life and medical programs. Detail coming soon.",
    diagnosticEyebrow: "Diagnostic",
    diagnosticTitle: "Risk Diagnostic",
    diagnosticBody:
      "Complete the interactive diagnostic below to receive a preliminary view of your protection gap.",
  },
  diagnostic: {
    sectionEyebrow: "Strategic Risk Diagnostic",
    sectionTitle: "Map your protection gap in three minutes.",
    sectionSubtitle:
      "Confidential, non-binding, and engineered to surface the structural gaps in your current coverage.",
    step: "Step",
    of: "of",
    next: "Continue",
    back: "Back",
    submit: "Unlock Full Analysis",
    restart: "Run a new diagnostic",
    s1Title: "What are you protecting?",
    s1Subtitle: "Select the objective that best reflects your priority today.",
    goals: {
      family: { title: "Family Protection", desc: "Income replacement and dependents' security." },
      corporate: { title: "Corporate Benefits", desc: "Group life and medical programs for employees." },
      wealth: { title: "Wealth Accumulation", desc: "Long-term capital build-up with life protection." },
    },
    s2TitleIndividual: "Tell us about you",
    s2TitleCorporate: "Tell us about your organization",
    s2Subtitle: "All inputs remain confidential and are used only to model your profile.",
    age: "Age",
    dependents: "Number of dependents",
    employees: "Number of employees",
    income: "Annual income (USD)",
    incomeCorp: "Average annual payroll per employee (USD)",
    s3Title: "Current coverage",
    s3Subtitle: "Estimate what you already have in place. Leave at zero if none.",
    currentLife: "Current life insurance coverage (USD)",
    currentMedical: "Current medical coverage limit (USD)",
    leadTitle: "Unlock the Full Analysis",
    leadSubtitle: "We'll generate your Protection Score and benchmark report.",
    name: "Full name",
    email: "Email",
    whatsapp: "WhatsApp (optional)",
    consent: "I agree to be contacted regarding this diagnostic.",
    resultsEyebrow: "Results",
    protectionScore: "Protection Score",
    scoreOutOf: "out of 100",
    scoreLow: "Significant exposure",
    scoreMid: "Partial coverage",
    scoreHigh: "Well structured",
    chartTitle: "Current coverage vs. recommended",
    chartCurrent: "Current",
    chartIdeal: "Recommended",
    metricLife: "Life",
    metricMedical: "Medical",
    metricSavings: "Wealth",
    gapLabel: "Estimated protection gap",
    recommendedLabel: "Recommended life coverage",
    disclaimer:
      "These are preliminary projections. Final quotes from our 4 partner providers will be adjusted during our private session.",
    bookCta: "Schedule private session",
    errorRequired: "Required",
    errorEmail: "Enter a valid email",
  },
};

const es: Dict = {
  nav: {
    home: "Inicio",
    services: "Servicios",
    corporate: "Corporativo",
    diagnostic: "Diagnóstico de Riesgo",
    cta: "Agendar Consultoría",
    toggleMenu: "Abrir menú",
  },
  hero: {
    badge: "Asesoría Independiente Multimarca",
    title1: "Protección",
    title2: "Patrimonial Estratégica,",
    titleHighlight: " diseñada",
    title3: "con discreción.",
    subtitle:
      "Curamos instrumentos de seguros y ahorro de las principales aseguradoras en una estrategia única y coherente — orientada a preservar capital, proteger a las familias y respaldar sus ambiciones de largo plazo.",
    primaryCta: "Iniciar Diagnóstico de Riesgo",
    secondaryCta: "Conocer Servicios",
    stat1Value: "14+",
    stat1Label: "Alianzas con aseguradoras en ramos de Salud, Vida y Corporativo",
    stat2Value: "A−",
    stat2Label: "Calificación promedio de solvencia de aseguradoras aliadas",
    stat3Value: "100%",
    stat3Label: "Asesoría independiente — sin exclusividades ni cautivas",
  },
  services: {
    eyebrow: "Áreas de Práctica",
    title1: "Tres disciplinas.",
    title2: "Una estrategia.",
    intro:
      "Cada mandato inicia con un diagnóstico estructurado. Las coberturas se proponen solo después de comprender el balance patrimonial que las respalda.",
    learnMore: "Más información",
    items: [
      {
        eyebrow: "01 — Salud",
        title: "Gastos Médicos Mayores",
        description:
          "Cobertura médica integral para personas y familias, estructurada con redes hospitalarias privadas y opciones de atención internacional.",
        points: ["Planes individuales y familiares", "Redes hospitalarias privadas", "Cobertura internacional"],
      },
      {
        eyebrow: "02 — Patrimonio",
        title: "Vida y Ahorro",
        description:
          "Instrumentos de blindaje patrimonial que combinan protección de vida con acumulación de capital de largo plazo, planeación sucesoria y eficiencia fiscal.",
        points: ["Vida entera y temporal", "Acumulación de capital", "Planeación sucesoria"],
      },
      {
        eyebrow: "03 — Corporativo",
        title: "Beneficios Corporativos",
        description:
          "Programas colectivos de vida y gastos médicos diseñados para atraer y retener talento, con administración a la medida de su organización.",
        points: ["Vida grupo", "Gastos médicos colectivos", "Planes ejecutivos"],
      },
    ],
  },
  approach: {
    eyebrow: "El Enfoque",
    title: "Asesoría antes que producto.",
    body: "No estamos vinculados a una sola aseguradora. Nuestro rol es modelar su exposición, comparar el mercado y estructurar coberturas alineadas con su estrategia patrimonial — no con el esquema de comisiones.",
    cta: "Iniciar un diagnóstico confidencial",
    steps: [
      ["Diagnóstico", "Entrevista estructurada para mapear la exposición en salud, vida y empresa."],
      ["Arquitectura", "Propuesta multiaseguradora comparada en cobertura, precio y solvencia."],
      ["Acompañamiento", "Revisiones anuales, gestión de siniestros y renegociación conforme evoluciona su situación."],
    ],
  },
  ctaBand: {
    title: "Conozca hoy mismo el estado real de su estrategia de protección.",
    cta: "Iniciar Diagnóstico de Riesgo",
  },
  footer: {
    tagline: "Asesoría independiente en seguros para personas, familias y corporaciones.",
    practiceAreas: "Áreas de Práctica",
    practiceList: ["Gastos Médicos Mayores", "Vida y Ahorro", "Beneficios Corporativos"],
    credentials: "Credenciales",
    credentialsList: [
      "Agente de Seguros con Cédula No. [XXXXX]",
      "Registrado ante [Autoridad Reguladora]",
      "Miembro, [Asociación Profesional]",
      "Cobertura de Responsabilidad Profesional (E&O)",
    ],
    office: "Oficina",
    officeList: ["[Dirección]", "[Ciudad, C.P.]", "contacto@[dominio].com", "+[País] [Teléfono]"],
    disclosure:
      "Aviso: Este sitio es operado por un intermediario de seguros independiente autorizado para distribuir productos de múltiples aseguradoras debidamente facultadas. La información tiene fines exclusivamente informativos y no constituye una oferta vinculante de cobertura. La emisión de pólizas, términos, exclusiones y precios son determinados por cada aseguradora conforme a la regulación aplicable. Todas las consultas son confidenciales.",
    rights: "Todos los derechos reservados.",
    legal: ["Aviso de Privacidad", "Términos del Servicio", "Política de Conflictos de Interés", "Procedimiento de Quejas"],
  },
  stub: {
    servicesTitle: "Áreas de práctica",
    servicesBody: "Desglose detallado próximamente.",
    corporateEyebrow: "Corporativo",
    corporateTitle: "Beneficios corporativos",
    corporateBody: "Programas colectivos de vida y gastos médicos. Detalle próximamente.",
    diagnosticEyebrow: "Diagnóstico",
    diagnosticTitle: "Diagnóstico de Riesgo",
    diagnosticBody:
      "Complete el diagnóstico interactivo a continuación para obtener una vista preliminar de su brecha de protección.",
  },
  diagnostic: {
    sectionEyebrow: "Diagnóstico Estratégico de Riesgo",
    sectionTitle: "Identifique su brecha de protección en tres minutos.",
    sectionSubtitle:
      "Confidencial, no vinculante y diseñado para revelar las brechas estructurales de su cobertura actual.",
    step: "Paso",
    of: "de",
    next: "Continuar",
    back: "Atrás",
    submit: "Desbloquear Análisis Completo",
    restart: "Realizar un nuevo diagnóstico",
    s1Title: "¿Qué desea proteger?",
    s1Subtitle: "Seleccione el objetivo que mejor refleje su prioridad actual.",
    goals: {
      family: { title: "Protección Familiar", desc: "Sustitución de ingresos y seguridad de dependientes." },
      corporate: { title: "Beneficios Corporativos", desc: "Programas colectivos de vida y gastos médicos para colaboradores." },
      wealth: { title: "Acumulación Patrimonial", desc: "Formación de capital de largo plazo con protección de vida." },
    },
    s2TitleIndividual: "Cuéntenos sobre usted",
    s2TitleCorporate: "Cuéntenos sobre su organización",
    s2Subtitle: "Toda la información es confidencial y se utiliza únicamente para modelar su perfil.",
    age: "Edad",
    dependents: "Número de dependientes",
    employees: "Número de colaboradores",
    income: "Ingreso anual (USD)",
    incomeCorp: "Nómina anual promedio por colaborador (USD)",
    s3Title: "Cobertura actual",
    s3Subtitle: "Estime lo que ya tiene contratado. Deje en cero si no aplica.",
    currentLife: "Suma asegurada de vida actual (USD)",
    currentMedical: "Límite de cobertura médica actual (USD)",
    leadTitle: "Desbloquee el Análisis Completo",
    leadSubtitle: "Generaremos su Score de Protección y reporte comparativo.",
    name: "Nombre completo",
    email: "Correo electrónico",
    whatsapp: "WhatsApp (opcional)",
    consent: "Acepto ser contactado en relación con este diagnóstico.",
    resultsEyebrow: "Resultados",
    protectionScore: "Score de Protección",
    scoreOutOf: "sobre 100",
    scoreLow: "Exposición significativa",
    scoreMid: "Cobertura parcial",
    scoreHigh: "Bien estructurado",
    chartTitle: "Cobertura actual vs. recomendada",
    chartCurrent: "Actual",
    chartIdeal: "Recomendado",
    metricLife: "Vida",
    metricMedical: "Médico",
    metricSavings: "Patrimonio",
    gapLabel: "Brecha de protección estimada",
    recommendedLabel: "Suma asegurada de vida recomendada",
    disclaimer:
      "Estas son proyecciones preliminares. Las cotizaciones finales de nuestras 4 aseguradoras aliadas se ajustarán durante nuestra sesión privada.",
    bookCta: "Agendar sesión privada",
    errorRequired: "Requerido",
    errorEmail: "Ingrese un correo válido",
  },
};

const dictionaries: Record<Lang, Dict> = { en, es };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const I18nContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "aegis.lang";

function detectLang(): Lang {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
  if (stored === "en" || stored === "es") return stored;
  const nav = (window.navigator.language || "es").toLowerCase();
  return nav.startsWith("en") ? "en" : "es";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const detected = detectLang();
    setLangState(detected);
    if (typeof document !== "undefined") {
      document.documentElement.lang = detected;
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, l);
      document.documentElement.lang = l;
    }
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  const base = "px-1.5 py-0.5 text-xs font-medium uppercase tracking-wider transition-colors";
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-border bg-card/50 px-1 py-0.5 ${className}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`${base} rounded-full ${lang === "en" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("es")}
        aria-pressed={lang === "es"}
        className={`${base} rounded-full ${lang === "es" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}
      >
        ES
      </button>
    </div>
  );
}
