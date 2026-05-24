import { T as jsxRuntimeExports } from "./server-CGB_TIdw.js";
import { u as useI18n, L as Link } from "./router-BkHXsxkP.js";
import { c as createLucideIcon, H as Header, F as Footer } from "./Footer-DAkQOq27.js";
import { H as HeartPulse, S as ShieldCheck, B as Building2, A as ArrowRight, R as RiskDiagnostic } from "./RiskDiagnostic-BUzZovss.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode);
const serviceIcons = [HeartPulse, ShieldCheck, Building2];
function Index() {
  const {
    t
  } = useI18n();
  const services = t.services.items.map((s, i) => ({
    ...s,
    icon: serviceIcons[i]
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 -z-10 opacity-[0.04]", style: {
        backgroundImage: "linear-gradient(var(--graphite) 1px, transparent 1px), linear-gradient(90deg, var(--graphite) 1px, transparent 1px)",
        backgroundSize: "64px 64px"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-10 lg:pb-32 lg:pt-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-16 lg:grid-cols-12 lg:gap-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" }),
            t.hero.badge
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-8 text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl", children: [
            t.hero.title1,
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            t.hero.title2,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: t.hero.titleHighlight }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            t.hero.title3
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg", children: t.hero.subtitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/risk-diagnostic", className: "group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:translate-y-[-1px] hover:shadow-lg", children: [
              t.hero.primaryCta,
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "transition-transform group-hover:translate-x-0.5" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/services", className: "inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted", children: t.hero.secondaryCta })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "lg:col-span-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col justify-end gap-8 border-l border-border pl-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { value: t.hero.stat1Value, label: t.hero.stat1Label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { value: t.hero.stat2Value, label: t.hero.stat2Label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { value: t.hero.stat3Value, label: t.hero.stat3Label })
        ] }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(RiskDiagnostic, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "services", className: "border-t border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-start justify-between gap-6 md:flex-row md:items-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-primary", children: t.services.eyebrow }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-4 text-4xl font-semibold tracking-tight md:text-5xl", children: [
            t.services.title1,
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            t.services.title2
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-sm text-sm leading-relaxed text-muted-foreground", children: t.services.intro })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3", children: services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group relative flex flex-col bg-card p-8 transition-colors hover:bg-background lg:p-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-widest text-muted-foreground", children: s.eyebrow }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 20, className: "text-primary", strokeWidth: 1.5 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-12 text-2xl font-semibold tracking-tight", children: s.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm leading-relaxed text-muted-foreground", children: s.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 space-y-2 border-t border-border pt-6 text-sm", children: s.points.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 text-foreground/80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1 w-1 rounded-full bg-primary" }),
          p
        ] }, p)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/services", className: "mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-primary", children: [
          t.services.learnMore,
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 15 })
        ] })
      ] }, s.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-primary", children: t.approach.eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-4xl font-semibold tracking-tight md:text-5xl", children: t.approach.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-lg text-base leading-relaxed text-muted-foreground", children: t.approach.body }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/risk-diagnostic", className: "mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90", children: [
          t.approach.cta,
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-8", children: t.approach.steps.map(([title, body], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "grid grid-cols-[auto_1fr] gap-6 border-t border-border pt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground", children: [
          "0",
          i + 1
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: body })
        ] })
      ] }, title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-t border-border bg-foreground text-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 lg:flex-row lg:items-center lg:px-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl", children: t.ctaBand.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/risk-diagnostic", className: "inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90", children: [
        t.ctaBand.cta,
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
function Stat({
  value,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl font-semibold tracking-tight", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs leading-relaxed text-muted-foreground", children: label })
  ] });
}
export {
  Index as component
};
