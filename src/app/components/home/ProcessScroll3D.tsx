import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "motion/react";
import {
  Compass,
  Headset,
  ShieldCheck,
  ReceiptIndianRupee,
  Check,
  MapPin,
  Users,
  Radio,
  Sparkles,
} from "lucide-react";
import { Eyebrow, GoldRule, P, useReducedMotionPref } from "./primitives";

/* ═══════════════════════════════════════════════════════════════
   The four steps. Order carries meaning here — the engagement is
   handed between parties (you → concierge → ops → finance), which
   is exactly why the visual is one object turning to a new face
   rather than four separate cards.
   ═══════════════════════════════════════════════════════════════ */

const STEPS = [
  {
    n: "01",
    icon: Compass,
    title: "Select & explore",
    body: "Browse curated venues by city, team size and budget. Walk through each space in a 360° virtual tour before you shortlist — you don't need a site visit to make the first call.",
  },
  {
    n: "02",
    icon: Headset,
    title: "Meet your concierge",
    body: "A dedicated concierge takes over your booking. They finalise the menu, arrange anything custom — décor, cake, AV, awards — and set up a physical site visit if your team wants one.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Event day, handled",
    body: "On the day, your concierge runs operations end to end: vendors, timings, headcount, escalations. Your group shows up and enjoys it. Nobody from your team is on ops duty.",
  },
  {
    n: "04",
    icon: ReceiptIndianRupee,
    title: "Billing & reimbursements",
    body: "One itemised, audit-ready GST invoice. Your concierge settles the vendors and walks any reimbursement claims through your finance team.",
  },
] as const;

const VENUE_IMG =
  "https://images.unsplash.com/photo-1559329007-49df57eb72b5?w=900&h=1100&fit=crop&auto=format&q=80";

/* ═══════════════════════════════════════════════════════════════
   Face chrome
   ═══════════════════════════════════════════════════════════════ */

function FaceShell({
  children,
  glow,
  tag,
}: {
  children: React.ReactNode;
  glow: string;
  tag: string;
}) {
  return (
    <div className="p-3d relative h-full w-full">
      {/* ambient bloom behind the panel */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 rounded-[60px] blur-3xl"
        style={{ background: glow, opacity: 0.5 }}
      />
      <div
        className="p-3d relative flex h-full w-full flex-col rounded-[26px] border"
        style={{
          borderColor: "rgba(255,255,255,0.12)",
          background:
            "linear-gradient(158deg, #1c1c20 0%, #131316 46%, #0b0b0c 100%)",
          boxShadow:
            "0 50px 90px -40px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.07)",
        }}
      >
        <div
          className="p-specular pointer-events-none absolute inset-0 z-20 rounded-[26px]"
          aria-hidden="true"
        />

        {/* bezel label */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
          <span className="p-eyebrow" style={{ color: "rgba(255,255,255,0.34)" }}>
            {tag}
          </span>
          <span className="flex gap-1.5" aria-hidden="true">
            {[0.5, 0.28, 0.16].map((o, i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: P.gold, opacity: o }}
              />
            ))}
          </span>
        </div>

        <div className="p-3d relative z-10 flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}

/* ── 01 · Virtual tour viewport ─────────────────────────────── */
function FaceExplore() {
  return (
    <FaceShell tag="Virtual tour" glow="radial-gradient(circle, rgba(201,162,39,0.28), transparent 65%)">
      <div className="p-3d relative h-full">
        <div
          className="relative h-full overflow-hidden rounded-2xl"
          style={{ transform: "translateZ(28px)" }}
        >
          <img
            src={VENUE_IMG}
            alt="Rooftop venue interior, shown in a 360-degree virtual tour"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(11,11,12,0.92) 4%, rgba(11,11,12,0.15) 46%, rgba(11,11,12,0.4) 100%)",
            }}
          />

          {/* viewfinder brackets */}
          {[
            "left-3 top-3 border-l-2 border-t-2",
            "right-3 top-3 border-r-2 border-t-2",
            "left-3 bottom-3 border-b-2 border-l-2",
            "right-3 bottom-3 border-b-2 border-r-2",
          ].map((c) => (
            <span
              key={c}
              aria-hidden="true"
              className={`absolute h-5 w-5 rounded-[3px] ${c}`}
              style={{ borderColor: "rgba(243,223,160,0.75)" }}
            />
          ))}

          <div
            className="absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md"
            style={{
              borderColor: "rgba(243,223,160,0.35)",
              background: "rgba(11,11,12,0.55)",
            }}
          >
            <Sparkles size={10} style={{ color: P.goldHi }} aria-hidden="true" />
            <span className="p-eyebrow" style={{ color: P.goldHi }}>
              360° tour
            </span>
          </div>

          <div className="absolute inset-x-4 bottom-4">
            <p
              className="text-lg font-semibold leading-tight text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Terrace 22 Rooftop
            </p>
            <div className="mt-1.5 flex items-center gap-3 text-[11px] text-white/55">
              <span className="flex items-center gap-1">
                <MapPin size={10} aria-hidden="true" /> Cyber City
              </span>
              <span className="flex items-center gap-1">
                <Users size={10} aria-hidden="true" /> 15–80
              </span>
            </div>
            {/* drag-to-look track */}
            <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/12">
              <div
                className="h-full w-2/5 rounded-full"
                style={{ background: P.metal }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* pins floating in front of the plate */}
        {[
          { label: "Bar deck", top: "22%", left: "-6%", z: 74 },
          { label: "Stage", top: "44%", left: "62%", z: 96 },
        ].map((pin) => (
          <span
            key={pin.label}
            className="absolute flex items-center gap-1.5 rounded-full border px-2.5 py-1 backdrop-blur-md"
            style={{
              top: pin.top,
              left: pin.left,
              transform: `translateZ(${pin.z}px)`,
              borderColor: "rgba(255,255,255,0.16)",
              background: "rgba(11,11,12,0.72)",
              boxShadow: "0 12px 26px -10px rgba(0,0,0,0.9)",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: P.goldHi }} />
            <span className="p-eyebrow" style={{ color: "rgba(255,255,255,0.8)" }}>
              {pin.label}
            </span>
          </span>
        ))}
      </div>
    </FaceShell>
  );
}

/* ── 02 · Concierge assignment ──────────────────────────────── */
function FaceConcierge() {
  return (
    <FaceShell tag="Your concierge" glow="radial-gradient(circle, rgba(201,162,39,0.24), transparent 65%)">
      <div className="p-3d relative flex h-full flex-col">
        <div
          className="flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4"
          style={{ transform: "translateZ(34px)" }}
        >
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold"
            style={{
              background: P.metal,
              color: "#241c02",
              fontFamily: "'Playfair Display', serif",
              boxShadow: "0 0 0 1px rgba(243,223,160,0.4), 0 10px 26px -8px rgba(201,162,39,0.6)",
            }}
            aria-hidden="true"
          >
            AM
          </span>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold text-white">Aarti Menon</p>
            <p className="mt-0.5 text-xs text-white/45">Concierge · Gurgaon</p>
            <span className="mt-2 inline-flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "#34d399" }}
                aria-hidden="true"
              />
              <span className="p-eyebrow" style={{ color: "#34d399" }}>
                Assigned
              </span>
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          {[
            { label: "Menu finalised — 6 veg, 4 non-veg", done: true, z: 52 },
            { label: "Décor & cake — confirmed", done: true, z: 66 },
            { label: "Site visit — Friday, 4:00 PM", done: false, z: 80 },
          ].map((task) => (
            <div
              key={task.label}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] px-3.5 py-3"
              style={{
                transform: `translateZ(${task.z}px)`,
                background: "rgba(255,255,255,0.028)",
                boxShadow: "0 16px 30px -18px rgba(0,0,0,0.9)",
              }}
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                style={{
                  background: task.done ? P.metal : "transparent",
                  border: task.done ? "none" : "1px dashed rgba(255,255,255,0.28)",
                }}
                aria-hidden="true"
              >
                {task.done && <Check size={11} color="#241c02" strokeWidth={3.5} />}
              </span>
              <span
                className="truncate text-[13px]"
                style={{ color: task.done ? "rgba(255,255,255,0.78)" : "rgba(255,255,255,0.45)" }}
              >
                {task.label}
              </span>
            </div>
          ))}
        </div>

        <div
          className="mt-auto rounded-2xl rounded-bl-md border p-3.5"
          style={{
            transform: "translateZ(96px)",
            borderColor: "rgba(201,162,39,0.3)",
            background: "rgba(201,162,39,0.09)",
            boxShadow: "0 22px 44px -22px rgba(0,0,0,0.95)",
          }}
        >
          <p className="text-[13px] leading-relaxed text-white/80">
            “Sorted the AV and moved dinner to 8. Anything else for Friday?”
          </p>
        </div>
      </div>
    </FaceShell>
  );
}

/* ── 03 · Run of show ───────────────────────────────────────── */
function FaceEventDay() {
  const cues = [
    { t: "18:30", label: "Doors & welcome drinks", done: true },
    { t: "19:15", label: "Dinner service", done: true },
    { t: "21:00", label: "Awards & speeches", done: false },
    { t: "22:30", label: "Cabs dispatched", done: false },
  ];

  return (
    <FaceShell tag="Run of show" glow="radial-gradient(circle, rgba(52,211,153,0.18), transparent 65%)">
      <div className="p-3d relative flex h-full flex-col">
        <div
          className="flex items-center justify-between rounded-2xl border border-white/[0.09] bg-white/[0.03] px-4 py-3"
          style={{ transform: "translateZ(34px)" }}
        >
          <span className="flex items-center gap-2">
            <Radio size={13} style={{ color: "#34d399" }} aria-hidden="true" />
            <span className="p-eyebrow" style={{ color: "#34d399" }}>
              Live · On track
            </span>
          </span>
          <span className="p-tabular text-xs text-white/45">62 guests</span>
        </div>

        <div className="relative mt-6 flex-1 pl-7">
          {/* the thread the cues hang from */}
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[9px] top-2 w-px"
            style={{
              background:
                "linear-gradient(to bottom, rgba(52,211,153,0.7) 0%, rgba(52,211,153,0.7) 45%, rgba(255,255,255,0.12) 45%)",
            }}
          />
          <div className="space-y-5">
            {cues.map((c) => (
              <div
                key={c.t}
                className="relative"
                style={{ transform: `translateZ(${c.done ? 58 : 44}px)` }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-1 flex h-[19px] w-[19px] items-center justify-center rounded-full"
                  style={{
                    background: c.done ? "#34d399" : "#1c1c20",
                    border: c.done ? "none" : "1px solid rgba(255,255,255,0.18)",
                  }}
                >
                  {c.done && <Check size={11} color="#062f22" strokeWidth={3.5} />}
                </span>
                <p
                  className="p-tabular text-[11px] font-semibold tracking-wider"
                  style={{ color: c.done ? "#34d399" : "rgba(255,255,255,0.35)" }}
                >
                  {c.t}
                </p>
                <p
                  className="mt-0.5 text-[13px]"
                  style={{ color: c.done ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.45)" }}
                >
                  {c.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-auto flex items-center gap-2.5 rounded-xl border px-3.5 py-3"
          style={{
            transform: "translateZ(88px)",
            borderColor: "rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.03)",
            boxShadow: "0 22px 40px -22px rgba(0,0,0,0.95)",
          }}
        >
          <ShieldCheck size={15} style={{ color: P.goldHi }} aria-hidden="true" />
          <span className="text-[12px] text-white/65">
            4 vendors coordinated · 0 escalations to your team
          </span>
        </div>
      </div>
    </FaceShell>
  );
}

/* ── 04 · Settlement ────────────────────────────────────────── */
function FaceBilling() {
  const lines = [
    { k: "Venue & F&B · 62 pax", v: "₹1,48,800" },
    { k: "Décor & AV", v: "₹22,500" },
    { k: "Cabs", v: "₹9,400" },
  ];

  return (
    <FaceShell tag="Invoice PO-2481" glow="radial-gradient(circle, rgba(201,162,39,0.26), transparent 65%)">
      <div className="p-3d relative flex h-full flex-col">
        <div
          className="rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4"
          style={{ transform: "translateZ(34px)" }}
        >
          <div className="space-y-3">
            {lines.map((l) => (
              <div key={l.k} className="flex items-baseline justify-between gap-4">
                <span className="truncate text-[13px] text-white/55">{l.k}</span>
                <span className="p-tabular shrink-0 text-[13px] font-medium text-white/85">
                  {l.v}
                </span>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 border-t border-white/[0.08] pt-3">
              <span className="text-[13px] text-white/55">GST @ 18%</span>
              <span className="p-tabular text-[13px] font-medium text-white/85">₹32,526</span>
            </div>
          </div>
        </div>

        <div
          className="mt-4 flex items-end justify-between rounded-2xl border px-4 py-4"
          style={{
            transform: "translateZ(64px)",
            borderColor: "rgba(201,162,39,0.28)",
            background: "rgba(201,162,39,0.07)",
          }}
        >
          <span className="p-eyebrow" style={{ color: "rgba(255,255,255,0.45)" }}>
            Total payable
          </span>
          <span
            className="p-tabular p-metal-text text-2xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            ₹2,13,226
          </span>
        </div>

        <div className="mt-auto space-y-2.5">
          {[
            { label: "Vendors settled by concierge", z: 76 },
            { label: "Reimbursement filed · 2 claims", z: 92 },
          ].map((chip) => (
            <div
              key={chip.label}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] px-3.5 py-3"
              style={{
                transform: `translateZ(${chip.z}px)`,
                background: "rgba(255,255,255,0.028)",
                boxShadow: "0 18px 34px -20px rgba(0,0,0,0.95)",
              }}
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                style={{ background: P.metal }}
                aria-hidden="true"
              >
                <Check size={11} color="#241c02" strokeWidth={3.5} />
              </span>
              <span className="truncate text-[13px] text-white/78">{chip.label}</span>
            </div>
          ))}
        </div>
      </div>
    </FaceShell>
  );
}

const FACES = [FaceExplore, FaceConcierge, FaceEventDay, FaceBilling];

/* ═══════════════════════════════════════════════════════════════
   Section
   ═══════════════════════════════════════════════════════════════ */

export default function ProcessScroll3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /* Dwell on each face, then turn. The flat stretches are the point:
     the object should feel parked while you read, not permanently drifting. */
  const rotRaw = useTransform(
    scrollYProgress,
    [0, 0.18, 0.32, 0.43, 0.57, 0.68, 0.82, 1],
    [0, 0, -90, -90, -180, -180, -270, -270],
  );
  const rotY = useSpring(rotRaw, { stiffness: 84, damping: 26, mass: 0.7 });
  const railScale = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.5 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = v < 0.25 ? 0 : v < 0.5 ? 1 : v < 0.75 ? 2 : 3;
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <>
      {/* ══ Desktop: sticky 3D runner ══ */}
      <section
        ref={sectionRef}
        aria-label="How PartyOS works"
        className="relative hidden lg:block"
        style={{ height: "420vh", background: P.ink }}
      >
        <div className="p-grain sticky top-0 flex h-screen items-center overflow-hidden">
          {/* stage bloom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 45% 55% at 72% 46%, rgba(201,162,39,0.13), transparent 70%)",
            }}
          />

          <div className="mx-auto grid w-full max-w-7xl grid-cols-[1.05fr_1fr] items-center gap-16 px-6">
            {/* ── Left: the four steps ── */}
            <div>
              <Eyebrow tone="gold">How it works</Eyebrow>
              <h2
                className="mt-6 text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Four steps.
                <br />
                <span className="p-metal-text italic">One point of contact.</span>
              </h2>

              <div className="mt-12 flex gap-8">
                {/* progress rail */}
                <div className="relative w-px shrink-0 bg-white/10" aria-hidden="true">
                  <motion.div
                    className="absolute inset-x-0 top-0 origin-top"
                    style={{ height: "100%", scaleY: railScale, background: P.metal }}
                  />
                </div>

                <ol className="flex-1 space-y-1">
                  {STEPS.map((step, i) => {
                    const on = i === active;
                    return (
                      <li key={step.n} className="py-3.5">
                        <motion.div
                          animate={{ opacity: on ? 1 : 0.32 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="flex items-center gap-4">
                            <span
                              className="p-eyebrow p-tabular"
                              style={{ color: on ? P.goldHi : "rgba(255,255,255,0.4)" }}
                            >
                              {step.n}
                            </span>
                            <step.icon
                              size={15}
                              aria-hidden="true"
                              style={{ color: on ? P.gold : "rgba(255,255,255,0.35)" }}
                            />
                            <h3
                              className="text-[26px] font-semibold leading-tight text-white"
                              style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                              {step.title}
                            </h3>
                          </div>

                          <motion.div
                            initial={false}
                            animate={{
                              height: on ? "auto" : 0,
                              opacity: on ? 1 : 0,
                            }}
                            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-md pl-[62px] pt-3 text-[15px] leading-relaxed text-white/55">
                              {step.body}
                            </p>
                          </motion.div>
                        </motion.div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* ── Right: the prism ── */}
            <div className="p-scene relative flex h-[560px] items-center justify-center">
              {/* floor */}
              <div
                aria-hidden="true"
                className="p-floor absolute left-1/2 top-[78%] h-[460px] w-[900px]"
                style={{ transform: "translateX(-50%) perspective(700px) rotateX(70deg)" }}
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[74%] h-40 w-[420px] -translate-x-1/2 rounded-[50%] blur-2xl"
                style={{ background: "rgba(201,162,39,0.16)" }}
              />

              {/* motes */}
              {!reduced &&
                [
                  { l: "12%", t: "18%", d: "0s", s: 3 },
                  { l: "84%", t: "30%", d: "2.4s", s: 2 },
                  { l: "22%", t: "76%", d: "4.8s", s: 2 },
                  { l: "78%", t: "82%", d: "1.2s", s: 3 },
                ].map((m) => (
                  <span
                    key={m.l + m.t}
                    aria-hidden="true"
                    className="p-mote absolute rounded-full"
                    style={{
                      left: m.l,
                      top: m.t,
                      width: m.s,
                      height: m.s,
                      background: P.goldHi,
                      animationDelay: m.d,
                      boxShadow: `0 0 ${m.s * 4}px rgba(243,223,160,0.8)`,
                    }}
                  />
                ))}

              <div className="p-3d" style={{ transform: "rotateX(-7deg)" }}>
                <motion.div
                  className="p-3d relative"
                  style={{
                    width: 400,
                    height: 470,
                    rotateY: reduced ? rotRaw : rotY,
                    transformStyle: "preserve-3d",
                  }}
                >
                  {FACES.map((Face, i) => (
                    <div
                      key={i}
                      className="p-3d p-face-backface absolute inset-0"
                      style={{ transform: `rotateY(${i * 90}deg) translateZ(200px)` }}
                      aria-hidden={i !== active}
                    >
                      <Face />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Mobile / tablet: same content, stacked flat ══
           No scroll-jacking on touch — the faces read better as
           full-width panels than as a prism you can't orbit. */}
      <section
        aria-label="How PartyOS works"
        className="p-grain relative px-4 py-24 sm:px-6 lg:hidden"
        style={{ background: P.ink }}
      >
        <Eyebrow tone="gold">How it works</Eyebrow>
        <h2
          className="mt-6 text-[38px] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Four steps.
          <br />
          <span className="p-metal-text italic">One point of contact.</span>
        </h2>

        <ol className="mt-14 space-y-16">
          {STEPS.map((step, i) => {
            const Face = FACES[i];
            return (
              <li key={step.n}>
                <div className="flex items-center gap-3">
                  <span className="p-eyebrow p-tabular" style={{ color: P.goldHi }}>
                    {step.n}
                  </span>
                  <GoldRule className="max-w-[70px] flex-1" />
                  <step.icon size={15} aria-hidden="true" style={{ color: P.gold }} />
                </div>
                <h3
                  className="mt-4 text-[27px] font-semibold leading-tight text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/55">{step.body}</p>
                <div className="mt-8 h-[430px]">
                  <Face />
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
