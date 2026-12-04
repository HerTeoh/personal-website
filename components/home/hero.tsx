import FadeIn from "@/components/fade-in";

/**
 * Opening screen in the terminal style: the bottom card of the home page stack,
 * which the first chapter slides over as you scroll.
 */
export default function Hero() {
  return (
    <section
      data-chapter="~/intro"
      data-stack
      className="paper flex min-h-[calc(100svh-72px)] flex-col justify-center overflow-hidden bg-background py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12">
        <FadeIn>
          <p className="font-mono text-sm text-muted-foreground">$ whoami</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="mt-4 font-serif text-[clamp(3.5rem,11vw,9rem)] font-normal leading-none text-foreground">
            Her Teoh
          </h1>
        </FadeIn>
        <FadeIn delay={0.25}>
          <p className="mt-8 font-mono text-base text-foreground md:text-[19px]">
            &gt; data → operations → entrepreneurship → <span className="text-accent-strong">markets</span>
            <span
              className="caret ml-1.5 inline-block h-[1.1em] w-2.5 translate-y-[3px] bg-accent"
              aria-hidden="true"
            />
          </p>
        </FadeIn>
        <FadeIn delay={0.4}>
          <p className="mt-5 flex items-center gap-2.5 font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Singapore
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
