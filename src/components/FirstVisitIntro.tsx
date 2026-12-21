import { INTRO } from "@/lib/intro-content";

// Visible explanation shown with the empty state. Same text for people and bots.
export function FirstVisitIntro() {
  return (
    <section aria-labelledby="intro-what" className="max-w-2xl mx-auto pb-16 space-y-10 text-left">
      <div className="space-y-2">
        <h2 id="intro-what" className="font-display text-xl font-bold text-foreground">{INTRO.whatTitle}</h2>
        <p className="text-sm text-foreground/75 leading-relaxed">{INTRO.whatText}</p>
      </div>
      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-foreground">{INTRO.stepsTitle}</h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-foreground/75 leading-relaxed">
          {INTRO.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </div>
      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-foreground">{INTRO.dataTitle}</h2>
        <p className="text-sm text-foreground/75 leading-relaxed">{INTRO.dataText}</p>
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-xl font-bold text-foreground">{INTRO.faqTitle}</h2>
        <dl className="space-y-4">
          {INTRO.faq.map((f) => (
            <div key={f.q}>
              <dt className="text-sm font-semibold text-foreground">{f.q}</dt>
              <dd className="text-sm text-foreground/75 leading-relaxed mt-1">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
