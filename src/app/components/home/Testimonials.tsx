import { Star } from "lucide-react";
import type { Testimonial } from "../../types";
import { Eyebrow, GoldRule, P, Reveal } from "./primitives";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-1" aria-label={`${n} out of 5`}>
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={12} fill={P.gold} color={P.gold} aria-hidden="true" />
      ))}
    </span>
  );
}

function Avatar({ src, name, size = 44 }: { src: string; name: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full p-[1.5px]"
      style={{ background: P.metal, width: size, height: size }}
    >
      <img
        src={src}
        alt={name}
        loading="lazy"
        className="h-full w-full rounded-full object-cover"
        style={{ background: P.ink3 }}
      />
    </span>
  );
}

export default function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;

  const [hero, ...rest] = items;

  return (
    <section
      className="p-grain relative overflow-hidden py-24 lg:py-32"
      style={{ background: P.ink }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 45% at 88% 12%, rgba(201,162,39,0.14), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <Eyebrow tone="gold">Client word</Eyebrow>
        </Reveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* ── The pull quote ── */}
          <Reveal className="lg:col-span-7">
            <figure className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-14 select-none text-[170px] leading-none"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: P.gold,
                  opacity: 0.24,
                }}
              >
                &ldquo;
              </span>

              <blockquote
                className="relative text-[27px] font-medium leading-[1.32] tracking-[-0.015em] sm:text-[34px]"
                style={{ fontFamily: "'Playfair Display', serif", color: "rgba(255,255,255,0.94)" }}
              >
                {hero.quote}
              </blockquote>

              <figcaption className="mt-10">
                <GoldRule className="max-w-[120px]" />
                <div className="mt-6 flex items-center gap-4">
                  <Avatar src={hero.avatar} name={hero.name} size={52} />
                  <div>
                    <p className="text-[15px] font-semibold text-white">
                      {hero.name}
                    </p>
                    <p className="mt-0.5 text-[13px] text-white/45">
                      {hero.role}
                    </p>
                  </div>
                  <span className="ml-auto hidden sm:block">
                    <Stars n={hero.rating} />
                  </span>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          {/* ── Supporting voices ── */}
          <div className="space-y-10 lg:col-span-5">
            {rest.slice(0, 2).map((t, i) => (
              <Reveal key={t.name} delay={0.08 * (i + 1)}>
                <figure
                  className="rounded-[20px] border p-7"
                  style={{
                    borderColor: "rgba(255,255,255,0.09)",
                    background: "rgba(255,255,255,0.035)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
                  }}
                >
                  <Stars n={t.rating} />
                  <blockquote
                    className="mt-5 text-[15px] leading-relaxed text-white/65"
                  >
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3.5">
                    <Avatar src={t.avatar} name={t.name} />
                    <div className="min-w-0">
                      <p
                        className="truncate text-[14px] font-semibold text-white"
                      >
                        {t.name}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] text-white/40">
                        {t.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
