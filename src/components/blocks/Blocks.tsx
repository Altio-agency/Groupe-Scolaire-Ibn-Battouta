import clsx from "clsx";
import type { ReactNode } from "react";
import type { ImageName } from "@/lib/images";
import { Media } from "@/components/ui/Media/Media";
import { CheckList, Tags } from "@/components/ui/List/List";
import s from "./Blocks.module.scss";

// Small page blocks used by several pages. Each is presentational and takes already-translated text.

export function Quote({ image, imageAlt, quote, cite }: { image: ImageName; imageAlt: string; quote: string; cite: string }) {
  return (
    <figure className={s.quote}>
      <div className={s.quotePhoto}>
        <Media name={image} alt={imageAlt} position="30% 40%" sizes="260px" />
      </div>
      <div>
        <blockquote>{quote}</blockquote>
        <figcaption>{cite}</figcaption>
      </div>
    </figure>
  );
}

export type StripPhoto = { image: ImageName; alt: string; caption: string; position?: string };

// Three photos in a row (wide, then two narrower). Stacks on phones.
export function PhotoStrip({ photos }: { photos: StripPhoto[] }) {
  return (
    <div className={s.strip}>
      {photos.map((p) => (
        <figure key={p.image}>
          <Media name={p.image} alt={p.alt} position={p.position} sizes="(min-width: 1024px) 33vw, 100vw" />
          <figcaption>{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export type DaySlot = { time: string; text: string };

// "A day at school" by the hour: six slots, alternating tint.
export function DayStrip({ slots }: { slots: DaySlot[] }) {
  return (
    <ol className={s.day}>
      {slots.map((slot) => (
        <li key={slot.time}>
          <b>{slot.time}</b>
          <span>{slot.text}</span>
        </li>
      ))}
    </ol>
  );
}

export type LevelDetailData = { id: string; number: number; name: string; meta: string; learnTitle: string; learn: string[]; langTitle: string; languages: string[]; highlight?: string[]; hoursTitle: string; hours: string };

// One level on the Programs page: number + name, what is learned, languages and hours.
export function LevelDetail({ level }: { level: LevelDetailData }) {
  return (
    <article id={level.id} className={s.level}>
      <div>
        <span className={s.levelPin}>{level.number}</span>
        <h3>{level.name}</h3>
        <small>{level.meta}</small>
      </div>
      <div>
        <h4>{level.learnTitle}</h4>
        <CheckList items={level.learn} />
      </div>
      <div>
        <h4>{level.langTitle}</h4>
        <Tags items={level.languages} highlight={level.highlight} />
        <h4 className={s.hoursTitle}>{level.hoursTitle}</h4>
        <p>{level.hours}</p>
      </div>
    </article>
  );
}

export type PictoStep = { title: string; time: string; icon: "sun" | "book" | "robot" | "fruit" | "home"; now?: boolean };

const picto: Record<PictoStep["icon"], ReactNode> = {
  sun: (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="10" fill="#F0B556" />
      <g stroke="#D8912A" strokeWidth="3" strokeLinecap="round">
        <path d="M28 8v6M28 42v6M8 28h6M42 28h6M14 14l4 4M38 38l4 4M14 42l4-4M38 18l4-4" />
      </g>
    </svg>
  ),
  book: (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M10 16h16c2 0 2 2 2 2v26c0 0 0-2-2-2H10zM46 16H30c-2 0-2 2-2 2v26c0 0 0-2 2-2h16z" fill="#E3EDE6" stroke="#0E3B2E" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  ),
  robot: (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="10" y="22" width="36" height="22" rx="6" fill="#E3EDE6" stroke="#0E3B2E" strokeWidth="3" />
      <circle cx="21" cy="33" r="3" fill="#0E3B2E" />
      <circle cx="35" cy="33" r="3" fill="#0E3B2E" />
      <path d="M28 22v-8" stroke="#0E3B2E" strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="12" r="2.5" fill="#D8912A" />
    </svg>
  ),
  fruit: (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="30" r="14" fill="#F4DFC0" stroke="#D8912A" strokeWidth="3" />
      <path d="M28 16c0-5 4-8 8-8" stroke="#0E3B2E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M10 28L28 12l18 16v16H10z" fill="#E3EDE6" stroke="#0E3B2E" strokeWidth="3" strokeLinejoin="round" />
      <path d="M28 40s-6-3.5-6-8a3.5 3.5 0 0 1 6-2 3.5 3.5 0 0 1 6 2c0 4.5-6 8-6 8z" fill="#F0B556" stroke="#D8912A" strokeWidth="2" />
    </svg>
  ),
};

// Visual daily schedule (inclusion page): simple shapes, large labels, the current step highlighted.
export function PictoSchedule({ steps, nowLabel }: { steps: PictoStep[]; nowLabel: string }) {
  return (
    <ol className={s.picto}>
      {steps.map((st) => (
        <li key={st.title} className={clsx(st.now && s.pictoNow)}>
          {picto[st.icon]}
          <b>{st.title}</b>
          <span>
            {st.time}
            {st.now ? ` · ${nowLabel}` : ""}
          </span>
        </li>
      ))}
    </ol>
  );
}

// Schematic plan (not a real map): streets, blocks, the sea and a pin. A real map embed replaces it later.
export function SchematicMap({ label, pinLabel, street, sea }: { label: string; pinLabel: string; street: string; sea: string }) {
  return (
    <div className={s.map}>
      <svg viewBox="0 0 760 420" fill="none" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
        <rect width="760" height="420" fill="#EAE2CF" />
        <path d="M0 330 C 120 310, 240 340, 380 300 S 640 250, 760 270 V420 H0Z" fill="#CFE0D6" opacity=".7" />
        <g stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round">
          <path d="M-10 150 L770 120" />
          <path d="M280 -10 L330 430" />
          <path d="M520 -10 L470 430" />
        </g>
        <g stroke="#F7F1E6" strokeWidth="9" strokeLinecap="round">
          <path d="M-10 250 L770 230" />
          <path d="M120 -10 L160 430" />
          <path d="M650 -10 L640 430" />
        </g>
        <g fill="#D9CCB0">
          <rect x="350" y="40" width="90" height="60" rx="6" />
          <rect x="550" y="170" width="70" height="50" rx="6" />
          <rect x="190" y="170" width="60" height="50" rx="6" />
          <rect x="40" y="40" width="70" height="60" rx="6" />
        </g>
        <g transform="translate(385 160)">
          <circle r="42" fill="#0E3B2E" opacity=".12" />
          <path d="M0 -30 C 16 -30 24 -18 24 -8 C 24 8 0 28 0 28 C 0 28 -24 8 -24 -8 C -24 -18 -16 -30 0 -30Z" fill="#0E3B2E" />
          <circle cy="-10" r="8" fill="#F0B556" />
        </g>
        <g fontFamily="var(--font-jakarta), sans-serif" fontWeight="700" fontSize="14" fill="#0E3B2E">
          <text x="416" y="150">{pinLabel}</text>
          <text x="40" y="142" fill="#5A6A62" fontWeight="600">{street}</text>
          <text x="530" y="300" fill="#5A6A62" fontWeight="600">{sea}</text>
        </g>
      </svg>
      <span className={s.mapTag}>{label}</span>
    </div>
  );
}
