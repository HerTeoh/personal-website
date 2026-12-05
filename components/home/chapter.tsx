import type { ReactNode } from "react";
import FadeIn from "@/components/fade-in";

/**
 * One career chapter: number, role, title and text on one side, its diagram on the other.
 * Each chapter is a paper card in the home page stack; `bg` deepens a step per chapter
 * and Markets is the dark forest card.
 */
export default function Chapter({
  id,
  number,
  meta,
  title,
  bg,
  dark = false,
  figure,
  after,
  children,
}: {
  id: string;
  number: string;
  meta: string;
  title: string;
  bg: string;
  dark?: boolean;
  figure: ReactNode;
  after?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      {/* Jump target: Next.js won't scroll to a sticky element, and a stuck card can't be scrolled back to.
          69 px = the home header's height (one row at every width), so the card lands just under it. */}
      <span id={`chapter-${id}`} aria-hidden="true" className="block h-0 scroll-mt-[69px]" />
      <section
        data-chapter={`${number} ${title.toLowerCase()}`}
        aria-labelledby={`chapter-${id}-title`}
        data-stack
        className={`overflow-hidden rounded-t-[32px] pb-32 pt-28 shadow-[0_-24px_50px_rgba(11,22,17,0.14)] ${
          dark ? "paper-dark text-background" : "paper text-foreground"
        }`}
        style={{ backgroundColor: bg }}
      >
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-16 px-6 md:px-12">
          <FadeIn className="min-w-0 flex-[1_1_420px]">
            <p className={`font-mono text-[13px] ${dark ? "text-[#C9D3C8]" : "text-[#3E5248]"}`}>
              <span className={dark ? "text-[#F59A66]" : "text-[#8E3C17]"}>{number}</span> · {meta}
            </p>
            <h2 id={`chapter-${id}-title`} className="mb-5 mt-3.5 font-serif text-[clamp(2.25rem,9vw,3.5rem)] font-normal leading-tight">
              {title}
            </h2>
            <div className={`max-w-[520px] font-sans text-[17px] leading-[1.7] ${dark ? "text-[#C9D3C8]" : "text-[#2F4339]"}`}>
              {children}
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="min-w-0 flex-[1_1_420px]">
            {figure}
          </FadeIn>
        </div>
        {after}
      </section>
    </>
  );
}
