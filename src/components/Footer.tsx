import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="text-background">
              <Logo />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/60">
              Independent insurance advisory for individuals, families and corporations.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-background/50">
              Practice Areas
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-background/80">
              <li>Major Medical Expenses</li>
              <li>Life &amp; Savings</li>
              <li>Corporate Benefits</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-background/50">
              Credentials
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-background/80">
              <li>Licensed Insurance Agent No. [XXXXX]</li>
              <li>Registered with [Regulatory Authority]</li>
              <li>Member, [Professional Association]</li>
              <li>E&amp;O Insurance Coverage</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-background/50">
              Office
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-background/80">
              <li>[Street Address]</li>
              <li>[City, ZIP]</li>
              <li>contact@[domain].com</li>
              <li>+[Country] [Phone]</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-background/10 pt-8">
          <p className="text-xs leading-relaxed text-background/50">
            Disclosure: This site is operated by an independent insurance intermediary
            authorized to distribute products from multiple licensed carriers.
            Information presented is for general guidance only and does not constitute
            a binding offer of coverage. Policy issuance, terms, exclusions and pricing
            are determined by each carrier in accordance with applicable regulation.
            All consultations are confidential. © {new Date().getFullYear()} Aegis Capital
            Insurance Advisory. All rights reserved.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-background/60">
            <a href="#" className="hover:text-background">Privacy Notice</a>
            <a href="#" className="hover:text-background">Terms of Service</a>
            <a href="#" className="hover:text-background">Conflicts of Interest Policy</a>
            <a href="#" className="hover:text-background">Complaints Procedure</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
