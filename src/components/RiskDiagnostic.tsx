import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Lock,
  Check,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { z } from "zod";
import { useI18n } from "@/lib/i18n";
import {
  computeDiagnostic,
  formatUSD,
  type DiagnosticInput,
  type Goal,
} from "@/lib/diagnostic";

type Lead = { name: string; email: string; whatsapp: string; consent: boolean };

const initialInput: DiagnosticInput = {
  goal: "family",
  age: 35,
  dependents: 2,
  income: 80_000,
  currentLife: 0,
  currentMedical: 0,
};

const goalIcons: Record<Goal, typeof HeartPulse> = {
  family: HeartPulse,
  corporate: Building2,
  wealth: ShieldCheck,
};

const STEPS = 4; // 0: goal, 1: profile, 2: coverage, 3: lead -> results

const fade = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
} as const;

export function RiskDiagnostic() {
  const { t } = useI18n();
  const d = t.diagnostic;
  const [step, setStep] = useState(0);
  const [input, setInput] = useState<DiagnosticInput>(initialInput);
  const [lead, setLead] = useState<Lead>({ name: "", email: "", whatsapp: "", consent: false });
  const [errors, setErrors] = useState<Partial<Record<keyof Lead, string>>>({});
  const [unlocked, setUnlocked] = useState(false);

  const result = useMemo(() => computeDiagnostic(input), [input]);
  const isCorporate = input.goal === "corporate";

  const setField = <K extends keyof DiagnosticInput>(k: K, v: DiagnosticInput[K]) =>
    setInput((s) => ({ ...s, [k]: v }));

  const goNext = () => setStep((s) => Math.min(STEPS - 1, s + 1));
  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const leadSchema = z.object({
    name: z.string().trim().min(2, d.errorRequired).max(80),
    email: z.string().trim().email(d.errorEmail).max(120),
    whatsapp: z.string().trim().max(40).optional().or(z.literal("")),
    consent: z.literal(true, { errorMap: () => ({ message: d.errorRequired }) }),
  });

  const submitLead = () => {
    const parsed = leadSchema.safeParse(lead);
    if (!parsed.success) {
      const errs: Partial<Record<keyof Lead, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Lead;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setUnlocked(true);
  };

  const restart = () => {
    setStep(0);
    setInput(initialInput);
    setLead({ name: "", email: "", whatsapp: "", consent: false });
    setUnlocked(false);
  };

  const progress = unlocked ? 100 : ((step + 1) / STEPS) * 100;

  return (
    <section
      id="diagnostic"
      className="relative border-t border-border bg-gradient-to-b from-background to-card"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
            <Sparkles size={12} className="text-primary" />
            {d.sectionEyebrow}
          </span>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
            {d.sectionTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {d.sectionSubtitle}
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-background shadow-[0_30px_80px_-40px_color-mix(in_oklab,var(--graphite)_45%,transparent)]">
          {/* Progress */}
          <div className="flex items-center justify-between border-b border-border px-6 py-4 lg:px-10">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {unlocked ? d.resultsEyebrow : `${d.step} ${step + 1} ${d.of} ${STEPS}`}
            </span>
            <div className="ml-6 h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full bg-primary"
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          <div className="relative min-h-[460px] px-6 py-10 lg:px-12 lg:py-14">
            <AnimatePresence mode="wait">
              {!unlocked && step === 0 && (
                <motion.div key="s0" {...fade}>
                  <h3 className="text-2xl font-semibold tracking-tight">{d.s1Title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d.s1Subtitle}</p>
                  <div className="mt-8 grid gap-4 md:grid-cols-3">
                    {(Object.keys(d.goals) as Goal[]).map((g) => {
                      const Icon = goalIcons[g];
                      const active = input.goal === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setField("goal", g)}
                          className={`group relative flex flex-col rounded-xl border p-6 text-left transition-all ${
                            active
                              ? "border-primary bg-primary/5 shadow-[0_0_0_1px_var(--primary)]"
                              : "border-border hover:border-foreground/30"
                          }`}
                        >
                          <Icon
                            size={22}
                            strokeWidth={1.5}
                            className={active ? "text-primary" : "text-foreground/70"}
                          />
                          <h4 className="mt-6 text-base font-semibold">{d.goals[g].title}</h4>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                            {d.goals[g].desc}
                          </p>
                          {active && (
                            <span className="absolute right-4 top-4 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                              <Check size={12} strokeWidth={3} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {!unlocked && step === 1 && (
                <motion.div key="s1" {...fade}>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {isCorporate ? d.s2TitleCorporate : d.s2TitleIndividual}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d.s2Subtitle}</p>
                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <Field label={d.age}>
                      <NumberInput value={input.age} min={18} max={80} onChange={(v) => setField("age", v)} />
                    </Field>
                    <Field label={isCorporate ? d.employees : d.dependents}>
                      <NumberInput
                        value={input.dependents}
                        min={0}
                        max={isCorporate ? 10000 : 12}
                        onChange={(v) => setField("dependents", v)}
                      />
                    </Field>
                    <div className="md:col-span-2">
                      <Field label={isCorporate ? d.incomeCorp : d.income}>
                        <NumberInput
                          value={input.income}
                          min={0}
                          step={1000}
                          onChange={(v) => setField("income", v)}
                        />
                      </Field>
                    </div>
                  </div>
                </motion.div>
              )}

              {!unlocked && step === 2 && (
                <motion.div key="s2" {...fade}>
                  <h3 className="text-2xl font-semibold tracking-tight">{d.s3Title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d.s3Subtitle}</p>
                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <Field label={d.currentLife}>
                      <NumberInput
                        value={input.currentLife}
                        min={0}
                        step={10000}
                        onChange={(v) => setField("currentLife", v)}
                      />
                    </Field>
                    <Field label={d.currentMedical}>
                      <NumberInput
                        value={input.currentMedical}
                        min={0}
                        step={10000}
                        onChange={(v) => setField("currentMedical", v)}
                      />
                    </Field>
                  </div>
                </motion.div>
              )}

              {!unlocked && step === 3 && (
                <motion.div key="s3" {...fade}>
                  <div className="flex items-center gap-2">
                    <Lock size={16} className="text-primary" />
                    <h3 className="text-2xl font-semibold tracking-tight">{d.leadTitle}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{d.leadSubtitle}</p>
                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <Field label={d.name} error={errors.name}>
                      <TextInput
                        value={lead.name}
                        onChange={(v) => setLead((s) => ({ ...s, name: v }))}
                        maxLength={80}
                      />
                    </Field>
                    <Field label={d.email} error={errors.email}>
                      <TextInput
                        type="email"
                        value={lead.email}
                        onChange={(v) => setLead((s) => ({ ...s, email: v }))}
                        maxLength={120}
                      />
                    </Field>
                    <div className="md:col-span-2">
                      <Field label={d.whatsapp}>
                        <TextInput
                          value={lead.whatsapp}
                          onChange={(v) => setLead((s) => ({ ...s, whatsapp: v }))}
                          maxLength={40}
                        />
                      </Field>
                    </div>
                    <label className="md:col-span-2 flex items-start gap-3 text-xs text-muted-foreground">
                      <input
                        type="checkbox"
                        checked={lead.consent}
                        onChange={(e) => setLead((s) => ({ ...s, consent: e.target.checked }))}
                        className="mt-0.5 h-4 w-4 accent-[color:var(--primary)]"
                      />
                      <span>
                        {d.consent}
                        {errors.consent && (
                          <span className="ml-2 text-destructive">{errors.consent}</span>
                        )}
                      </span>
                    </label>
                  </div>
                </motion.div>
              )}

              {unlocked && (
                <motion.div key="results" {...fade}>
                  <Results result={result} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer / nav */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-card/50 px-6 py-5 lg:px-10">
            {!unlocked ? (
              <>
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-opacity disabled:opacity-30"
                >
                  <ArrowLeft size={15} />
                  {d.back}
                </button>
                {step < STEPS - 1 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                  >
                    {d.next}
                    <ArrowRight size={15} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submitLead}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:translate-y-[-1px] hover:shadow-lg"
                  >
                    {d.submit}
                    <ArrowRight size={15} />
                  </button>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={restart}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  ← {d.restart}
                </button>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {d.bookCta}
                  <ArrowRight size={15} />
                </a>
              </>
            )}
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          {d.disclaimer}
        </p>
      </div>
    </section>
  );
}

/* ---------- Subcomponents ---------- */

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <div className="mt-2">{children}</div>
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function NumberInput({
  value,
  onChange,
  min = 0,
  max,
  step = 1,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <input
      type="number"
      value={Number.isFinite(value) ? value : 0}
      min={min}
      max={max}
      step={step}
      onChange={(e) => {
        const v = e.target.value === "" ? 0 : Number(e.target.value);
        onChange(Number.isFinite(v) ? v : 0);
      }}
      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-base font-medium text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
    />
  );
}

function TextInput({
  value,
  onChange,
  type = "text",
  maxLength,
}: {
  value: string;
  onChange: (v: string) => void;
  type?: string;
  maxLength?: number;
}) {
  return (
    <input
      type={type}
      value={value}
      maxLength={maxLength}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-base text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
    />
  );
}

function Results({ result }: { result: ReturnType<typeof computeDiagnostic> }) {
  const { t } = useI18n();
  const d = t.diagnostic;
  const data = [
    {
      name: d.metricLife,
      [d.chartCurrent]: result.metrics.life.current,
      [d.chartIdeal]: result.metrics.life.ideal,
    },
    {
      name: d.metricMedical,
      [d.chartCurrent]: result.metrics.medical.current,
      [d.chartIdeal]: result.metrics.medical.ideal,
    },
    {
      name: d.metricSavings,
      [d.chartCurrent]: result.metrics.savings.current,
      [d.chartIdeal]: result.metrics.savings.ideal,
    },
  ];

  const score = result.protectionScore;
  const scoreLabel =
    score < 35 ? d.scoreLow : score < 70 ? d.scoreMid : d.scoreHigh;
  const scoreColor =
    score < 35
      ? "text-destructive"
      : score < 70
        ? "text-foreground"
        : "text-primary";

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      {/* Score panel */}
      <div className="lg:col-span-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
          {d.protectionScore}
        </span>
        <div className="mt-4 flex items-end gap-2">
          <span className={`text-7xl font-semibold tracking-tight ${scoreColor}`}>{score}</span>
          <span className="mb-3 text-sm text-muted-foreground">/ 100</span>
        </div>
        <p className="mt-1 text-sm font-medium text-foreground">{scoreLabel}</p>

        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-gradient-to-r from-primary/70 to-primary"
          />
        </div>

        <dl className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted-foreground">{d.recommendedLabel}</dt>
            <dd className="font-mono font-semibold tabular-nums">
              {formatUSD(result.recommendedLife)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted-foreground">{d.gapLabel}</dt>
            <dd className="font-mono font-semibold tabular-nums text-destructive">
              {formatUSD(result.lifeGap)}
            </dd>
          </div>
        </dl>
      </div>

      {/* Chart panel */}
      <div className="lg:col-span-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {d.chartTitle}
        </span>
        <div className="mt-4 h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={false}
                tickFormatter={(v) => formatUSD(Number(v))}
                width={60}
              />
              <Tooltip
                cursor={{ fill: "color-mix(in oklab, var(--primary) 6%, transparent)" }}
                contentStyle={{
                  background: "var(--background)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                formatter={(v: number) => formatUSD(v)}
              />
              <Legend
                wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                iconType="circle"
              />
              <Bar dataKey={d.chartCurrent} radius={[4, 4, 0, 0]}>
                {data.map((_, i) => (
                  <Cell key={i} fill="var(--graphite)" />
                ))}
              </Bar>
              <Bar dataKey={d.chartIdeal} radius={[4, 4, 0, 0]}>
                {data.map((_, i) => (
                  <Cell key={i} fill="var(--emerald-brand)" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
