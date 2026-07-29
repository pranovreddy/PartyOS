import { useEffect, useRef, useState } from "react";
import { MapPin, PartyPopper, Users, IndianRupee, Search, ArrowDown } from "lucide-react";
import { Eyebrow, P, useReducedMotionPref } from "./primitives";

/* Royalty-free footage — Mixkit Free License (no attribution required).
   https://mixkit.co/free-stock-video/close-up-of-a-group-of-friends-sharing-a-toast-48636/
   Swap CLIP for your own brand film when it's shot; the still plate below
   carries the hero on its own if the video never loads. */
const CLIP = "https://assets.mixkit.co/videos/48636/48636-720.mp4";
const CLIP_POSTER = "https://assets.mixkit.co/videos/48636/48636-thumb-720-3.jpg";
const STILL =
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1920&h=1280&fit=crop&auto=format&q=80";

const CITIES = ["Bangalore", "Mumbai", "Gurgaon", "Hyderabad", "Delhi", "Chennai", "Pune"];
const EVENT_TYPES = [
  "Team Lunch",
  "Team Dinner",
  "Office Party",
  "Rooftop",
  "Brewery",
  "Club Night",
  "Team Outing",
];
const SIZES = ["5-10", "10-20", "20-50", "50-100", "100+"];

/* ── Field primitives for the dark console ───────────────────────── */

function FieldShell({
  icon: Icon,
  label,
  htmlFor,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 px-5 py-4 lg:py-5">
      <label
        htmlFor={htmlFor}
        className="p-eyebrow mb-3 flex items-center gap-2"
        style={{ color: "rgba(255,255,255,0.42)" }}
      >
        <Icon size={11} style={{ color: P.gold }} aria-hidden="true" />
        {label}
      </label>
      {children}
    </div>
  );
}

const selectClass =
  "p-focus w-full cursor-pointer appearance-none truncate bg-transparent text-[15px] font-medium text-white outline-none";

export default function HeroCinematic({
  onSearch,
}: {
  onSearch: (q: Record<string, string | number>) => void;
}) {
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [size, setSize] = useState("");
  const [budget, setBudget] = useState(2500);
  const [videoOn, setVideoOn] = useState(false);
  const [allowVideo, setAllowVideo] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotionPref();

  /* A 6 MB loop is the wrong trade on a phone, on a metered connection, or
     for someone who asked for calm. The still plate carries those cases. */
  useEffect(() => {
    if (reduced) {
      setAllowVideo(false);
      setVideoOn(false);
      videoRef.current?.pause();
      return;
    }
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const wideEnough =
      typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;
    setAllowVideo(wideEnough && !conn?.saveData);
  }, [reduced]);

  const submit = () => onSearch({ city, type, size, budget });

  return (
    <section className="relative isolate overflow-hidden" style={{ background: P.ink }}>
      {/* ── Plate: still first, film fades over it once it can actually play ── */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          className={`absolute inset-0 bg-cover bg-center ${reduced ? "" : "p-kenburns"}`}
          style={{ backgroundImage: `url(${STILL})` }}
        />
        {allowVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms]"
            style={{ opacity: videoOn ? 1 : 0 }}
            src={CLIP}
            poster={CLIP_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setVideoOn(true)}
            onError={() => setVideoOn(false)}
          />
        )}

        {/* Grade the footage down to something a luxury brand would sign off on */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(11,11,12,0.28)", backdropFilter: "saturate(0.9)" }}
        />
        {/* Left-weighted scrim so the headline always has contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(11,11,12,0.95) 0%, rgba(11,11,12,0.86) 30%, rgba(11,11,12,0.55) 62%, rgba(11,11,12,0.34) 100%)",
          }}
        />
        {/* Floor scrim into the console, plus a warm gold bloom top-right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(11,11,12,0.98) 0%, rgba(11,11,12,0.55) 26%, transparent 55%), radial-gradient(ellipse 60% 50% at 88% 8%, rgba(201,162,39,0.20), transparent 70%)",
          }}
        />
      </div>

      {/* Grain sits above the grade, below the type */}
      <div className="p-grain pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 lg:min-h-[100vh] lg:pt-36">
        {/* ── Headline block ── */}
        <div className="max-w-2xl">
          <Eyebrow tone="gold">Concierge-led corporate experiences</Eyebrow>

          <h1
            className="mt-7 text-[44px] font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[80px]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Book the room.
            <br />
            <em className="p-metal-text italic">We&apos;ll run the night.</em>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
            Curated venues for teams of 10 to 500 across 12 Indian cities — with a dedicated
            concierge from first shortlist to final invoice.
          </p>
        </div>

        {/* ── Search console ── */}
        <div className="mt-10 lg:mt-14">
          <div
            className="overflow-hidden rounded-[26px] border shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]"
            style={{
              background: "rgba(18,18,20,0.62)",
              borderColor: "rgba(255,255,255,0.11)",
              backdropFilter: "blur(26px)",
              WebkitBackdropFilter: "blur(26px)",
            }}
          >
            {/* gold hairline along the top edge — the console's bezel */}
            <div
              aria-hidden="true"
              className="h-px w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(201,162,39,0.6), rgba(243,223,160,0.85), rgba(201,162,39,0.6), transparent)",
              }}
            />

            <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1fr_1fr_1fr_1.15fr_auto] lg:divide-x lg:divide-white/10">
              <FieldShell icon={MapPin} label="City" htmlFor="hero-city">
                <select
                  id="hero-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={selectClass}
                >
                  <option value="" style={{ color: "#111" }}>
                    All cities
                  </option>
                  {CITIES.map((c) => (
                    <option key={c} value={c} style={{ color: "#111" }}>
                      {c}
                    </option>
                  ))}
                </select>
              </FieldShell>

              <FieldShell icon={PartyPopper} label="Experience" htmlFor="hero-type">
                <select
                  id="hero-type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className={selectClass}
                >
                  <option value="" style={{ color: "#111" }}>
                    Any experience
                  </option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t} style={{ color: "#111" }}>
                      {t}
                    </option>
                  ))}
                </select>
              </FieldShell>

              <FieldShell icon={Users} label="Team size" htmlFor="hero-size">
                <select
                  id="hero-size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className={selectClass}
                >
                  <option value="" style={{ color: "#111" }}>
                    Any size
                  </option>
                  {SIZES.map((s) => (
                    <option key={s} value={s} style={{ color: "#111" }}>
                      {s} guests
                    </option>
                  ))}
                </select>
              </FieldShell>

              <FieldShell icon={IndianRupee} label="Budget / person" htmlFor="hero-budget">
                <div className="flex items-center gap-4">
                  <input
                    id="hero-budget"
                    type="range"
                    min={500}
                    max={5000}
                    step={100}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="p-focus h-1 w-full cursor-pointer"
                    style={{ accentColor: P.gold }}
                  />
                  <span
                    className="p-tabular shrink-0 text-[15px] font-semibold"
                    style={{ color: P.goldHi }}
                  >
                    ₹{budget.toLocaleString("en-IN")}
                  </span>
                </div>
              </FieldShell>

              <div className="p-3 lg:flex lg:items-center lg:p-3">
                <button
                  onClick={submit}
                  className="p-metal-fill p-focus group flex w-full items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-[15px] font-semibold transition-transform duration-200 active:scale-[0.985] lg:h-full lg:py-0"
                  style={{ color: "#241c02" }}
                >
                  <Search size={17} aria-hidden="true" />
                  <span className="whitespace-nowrap">Find experiences</span>
                </button>
              </div>
            </div>
          </div>

          {/* ── Trust strip ── */}
          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
            {[
              "1,200+ corporate teams",
              "500 curated venues",
              "GST invoicing built in",
              "12 cities",
            ].map((item, i) => (
              <li key={item} className="flex items-center gap-6">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-3 w-px sm:block"
                    style={{ background: "rgba(255,255,255,0.16)" }}
                  />
                )}
                <span className="p-eyebrow" style={{ color: "rgba(255,255,255,0.38)" }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Scroll cue ── */}
        <div className="mt-10 hidden items-center gap-3 lg:flex" aria-hidden="true">
          <span
            className="relative flex h-7 w-4 items-start justify-center rounded-full border pt-1.5"
            style={{ borderColor: "rgba(255,255,255,0.22)" }}
          >
            <span
              className="p-cue-dot h-1 w-1 rounded-full"
              style={{ background: P.goldHi }}
            />
          </span>
          <span className="p-eyebrow" style={{ color: "rgba(255,255,255,0.3)" }}>
            How it works
          </span>
          <ArrowDown size={12} style={{ color: "rgba(255,255,255,0.3)" }} />
        </div>
      </div>
    </section>
  );
}
