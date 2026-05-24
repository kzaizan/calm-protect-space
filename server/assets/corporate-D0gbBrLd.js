import { T as jsxRuntimeExports } from "./server-CGB_TIdw.js";
import { H as Header, F as Footer } from "./Footer-DAkQOq27.js";
import { u as useI18n } from "./router-BkHXsxkP.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function CorporatePage() {
  const {
    t
  } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto max-w-7xl px-6 py-32 lg:px-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-primary", children: t.stub.corporateEyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-5xl font-semibold tracking-tight", children: t.stub.corporateTitle }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-2xl text-muted-foreground", children: t.stub.corporateBody })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  CorporatePage as component
};
