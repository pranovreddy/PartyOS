import { MapPin, Users, Star, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Experience } from "../../types";
import { Eyebrow, P, Reveal } from "./primitives";

/* One plate, two crops. The lede venue earns the wide frame; the rest
   run as portraits beside it — a magazine spread, not a card grid. */
function VenueTile({
  exp,
  lede = false,
  onClick,
}: {
  exp: Experience;
  lede?: boolean;
  onClick: () => void;
}) {
  return (
    <article
      className="group relative h-full w-full overflow-hidden rounded-[22px] text-left"
      style={{ background: P.ink2 }}
    >
      <div className={`relative w-full overflow-hidden ${lede ? "h-full min-h-[440px]" : "h-full min-h-[212px]"}`}>
        <img
          src={exp.image}
          alt={exp.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />

        {/* the scrim that lets type live on the plate */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: lede
              ? "linear-gradient(to top, rgba(11,11,12,0.95) 2%, rgba(11,11,12,0.5) 34%, rgba(11,11,12,0.05) 62%, rgba(11,11,12,0.35) 100%)"
              : "linear-gradient(to top, rgba(11,11,12,0.94) 4%, rgba(11,11,12,0.35) 48%, rgba(11,11,12,0.15) 100%)",
          }}
        />

        {/* top row: type + rating */}
        <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-3">
          <span
            className="p-eyebrow rounded-full border px-3 py-1.5 backdrop-blur-md"
            style={{
              color: P.goldHi,
              borderColor: "rgba(243,223,160,0.34)",
              background: "rgba(11,11,12,0.5)",
            }}
          >
            {exp.type}
          </span>
          <span
            className="flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 backdrop-blur-md"
            style={{ borderColor: "rgba(255,255,255,0.16)", background: "rgba(11,11,12,0.5)" }}
          >
            <Star size={11} fill={P.gold} color={P.gold} aria-hidden="true" />
            <span className="p-tabular text-[12px] font-semibold text-white">{exp.rating}</span>
            <span className="p-tabular text-[11px] text-white/45">
              ({exp.reviews.toLocaleString("en-IN")})
            </span>
          </span>
        </div>

        {/* hover affordance */}
        <span
          aria-hidden="true"
          className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 translate-x-4 items-center justify-center rounded-full opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100"
          style={{ background: P.metal }}
        >
          <ArrowUpRight size={18} color="#241c02" strokeWidth={2.5} />
        </span>

        {/* bottom plate */}
        <div className="absolute inset-x-5 bottom-5">
          <span
            aria-hidden="true"
            className="p-draw mb-4 block h-px w-full origin-left"
            style={{ background: P.metal }}
          />

          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <h3
                className={`truncate font-semibold leading-tight text-white ${lede ? "text-[30px]" : "text-[19px]"}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {exp.name}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-white/50">
                <span className="flex items-center gap-1.5">
                  <MapPin size={11} aria-hidden="true" /> {exp.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={11} aria-hidden="true" /> {exp.capacity} guests
                </span>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <span
                className={`p-tabular p-metal-text block font-bold leading-none ${lede ? "text-[28px]" : "text-[20px]"}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                ₹{exp.price.toLocaleString("en-IN")}
              </span>
              <span className="p-eyebrow mt-1.5 block" style={{ color: "rgba(255,255,255,0.36)" }}>
                per person
              </span>
            </div>
          </div>

          {lede && (
            <p className="mt-4 hidden max-w-lg text-[13px] leading-relaxed text-white/50 xl:block">
              {exp.description.split(". ")[0]}.
            </p>
          )}
        </div>
      </div>

      {/* Stretched link: keeps the whole plate clickable without nesting a
          heading inside a <button>, which isn't valid content. */}
      <button
        onClick={onClick}
        className="p-focus absolute inset-0 z-30 h-full w-full rounded-[22px]"
      >
        <span className="sr-only">View {exp.name}</span>
      </button>
    </article>
  );
}

export default function FeaturedExperiences({
  items,
  onOpen,
  onViewAll,
}: {
  items: Experience[];
  onOpen: (exp: Experience) => void;
  onViewAll: () => void;
}) {
  if (items.length === 0) return null;

  const [lede, ...rest] = items;

  return (
    <section className="relative overflow-hidden py-24 lg:py-32" style={{ background: P.bone }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 15% 0%, rgba(201,162,39,0.13), transparent 68%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow tone="gold">Featured venues</Eyebrow>
              <h2
                className="mt-6 max-w-xl text-[38px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl"
                style={{ fontFamily: "'Playfair Display', serif", color: "#17161a" }}
              >
                Spaces we&apos;d put <span className="p-metal-text italic">our own name</span> on
              </h2>
            </div>

            <button
              onClick={onViewAll}
              className="p-focus group flex items-center gap-2.5 pb-2 text-sm font-semibold transition-opacity hover:opacity-60"
              style={{ color: "#17161a" }}
            >
              View all 500 venues
              <ArrowRight
                size={15}
                className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
              />
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
            <div className="lg:col-span-7 lg:row-span-2">
              <VenueTile exp={lede} lede onClick={() => onOpen(lede)} />
            </div>
            {rest.slice(0, 2).map((exp) => (
              <div key={exp.id} className="lg:col-span-5">
                <VenueTile exp={exp} onClick={() => onOpen(exp)} />
              </div>
            ))}
          </div>
        </Reveal>

        {/* every venue is inspected — say it once, quietly, under the grid */}
        <Reveal delay={0.15}>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed" style={{ color: P.slate }}>
            Every venue is visited and inspected by our team before it goes live — capacity,
            acoustics, kitchen, accessibility and billing readiness. If a space can&apos;t host your
            group properly, it isn&apos;t on this list.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
