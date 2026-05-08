import { Logo } from "./Logo";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  const f = t.footer;
  return (
    <footer className="border-t border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="text-background">
              <Logo />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/60">{f.tagline}</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-background/50">
              {f.practiceAreas}
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-background/80">
              {f.practiceList.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-background/50">
              {f.credentials}
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-background/80">
              {f.credentialsList.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-background/50">
              {f.office}
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-background/80">
              {f.officeList.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-background/10 pt-8">
          <p className="text-xs leading-relaxed text-background/50">
            {f.disclosure} © {new Date().getFullYear()} Aegis Capital Insurance Advisory. {f.rights}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-background/60">
            {f.legal.map((l) => (
              <a key={l} href="#" className="hover:text-background">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
