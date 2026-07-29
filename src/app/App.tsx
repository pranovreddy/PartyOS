import { useState, useEffect } from "react";
import {
  MapPin, Search, Users, Star, Heart, Share2,
  ArrowRight, Menu, X, Check,
  Bell, LogOut, Phone, Mail, MessageCircle,
  Download, Copy, Building2,
  CreditCard, Shield, Award, Gift, Calendar,
  IndianRupee, Globe, Instagram, Linkedin,
  PartyPopper, Filter, ChevronLeft, TrendingUp,
  BarChart2, Plus, Minus, Zap,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import type { Experience } from "./types";
import HeroCinematic from "./components/home/HeroCinematic";
import ProcessScroll3D from "./components/home/ProcessScroll3D";
import FeaturedExperiences from "./components/home/FeaturedExperiences";
import Testimonials from "./components/home/Testimonials";
import { Eyebrow, GoldRule, P, Reveal } from "./components/home/primitives";

// ──────────────────────── TYPES ────────────────────────
type Page = "home" | "search" | "detail" | "review" | "payment" | "confirmation" | "profile" | "admin";

// ──────────────────────── CONSTANTS ────────────────────────
const GOLD = "#C9A227";
const GOLD_LIGHT = "#FBF0D4";

// ──────────────────────── DATA ────────────────────────
const experiences: Experience[] = [
  {
    id: 1,
    name: "Skydeck Brewery & Grill",
    location: "Koramangala, Bangalore",
    city: "Bangalore",
    type: "Brewery",
    price: 1800,
    rating: 4.8,
    reviews: 450,
    capacity: "20–150",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&auto=format",
    ],
    description: "Perched 12 floors above Koramangala, Skydeck offers an unparalleled brewery experience with 24 craft beers on tap, a full kitchen, and panoramic city views. The dedicated corporate floor seats up to 80 guests privately—perfect for team celebrations, year-end parties, and milestone dinners.",
    amenities: ["Open Bar", "Live Music", "Valet Parking", "Private Deck", "AV Setup", "Corporate Billing", "Dedicated Host", "Customised Menu"],
    tags: ["Brewery", "Rooftop", "Live Music", "Outdoor"],
    available: "Available this Friday",
    isFeatured: true,
  },
  {
    id: 2,
    name: "The Grand Ballroom",
    location: "BKC, Mumbai",
    city: "Mumbai",
    type: "Office Party",
    price: 3200,
    rating: 4.9,
    reviews: 312,
    capacity: "50–500",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=800&fit=crop&auto=format",
    ],
    description: "Mumbai's most prestigious corporate event venue. The Grand Ballroom blends timeless elegance with state-of-the-art facilities. A stage, full AV, and a dedicated event coordinator ensure every detail is handled so you can focus on your team.",
    amenities: ["Full Catering", "Stage & AV", "Valet Parking", "Green Room", "Event Coordinator", "GST Invoice"],
    tags: ["Ballroom", "Indoor", "Large Capacity", "Premium"],
    available: "Available next week",
    isFeatured: true,
  },
  {
    id: 3,
    name: "Terrace 22 Rooftop",
    location: "Cyber City, Gurgaon",
    city: "Gurgaon",
    type: "Rooftop",
    price: 2400,
    rating: 4.7,
    reviews: 228,
    capacity: "15–80",
    image: "https://images.unsplash.com/photo-1559329007-49df57eb72b5?w=800&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1559329007-49df57eb72b5?w=1200&h=800&fit=crop&auto=format",
    ],
    description: "An open-air rooftop on the 22nd floor of Cyber Hub with breathtaking skyline views, curated menus, and a full craft cocktail bar. The dedicated corporate section accommodates up to 80 guests with complete privacy.",
    amenities: ["Private Section", "Cocktail Bar", "DJ Setup", "Corporate Billing", "Parking"],
    tags: ["Rooftop", "Outdoor", "DJ", "View"],
    available: "Available Saturday",
    isFeatured: true,
  },
  {
    id: 4,
    name: "Social District Club",
    location: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    type: "Club Night",
    price: 2200,
    rating: 4.6,
    reviews: 183,
    capacity: "30–200",
    image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=1200&h=800&fit=crop&auto=format",
    ],
    description: "Hyderabad's premier corporate club experience. Private booths, world-class resident DJs, and a curated spirits selection. Ideal for team milestones, sales celebrations, and year-end parties.",
    amenities: ["Private Booths", "Open Bar", "Live DJ", "Security", "VIP Entry", "Corporate Package"],
    tags: ["Club", "Night", "DJ", "VIP"],
    available: "Fri & Sat evenings",
    isFeatured: false,
  },
  {
    id: 5,
    name: "Olive Garden Private Dining",
    location: "Indiranagar, Bangalore",
    city: "Bangalore",
    type: "Team Lunch",
    price: 1200,
    rating: 4.8,
    reviews: 567,
    capacity: "10–60",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop&auto=format",
    ],
    description: "A serene garden restaurant with private dining rooms. Known for exceptional Mediterranean cuisine and impeccable service—the favourite of Bangalore's tech leaders for intimate team lunches and investor dinners.",
    amenities: ["Private Rooms", "Veg & Non-Veg Menu", "Full Bar", "Parking", "Corporate Billing"],
    tags: ["Lunch", "Dinner", "Garden", "Mediterranean"],
    available: "Available weekdays",
    isFeatured: false,
  },
  {
    id: 6,
    name: "Harbor View Seafood Club",
    location: "Bandra, Mumbai",
    city: "Mumbai",
    type: "Team Dinner",
    price: 2800,
    rating: 4.7,
    reviews: 291,
    capacity: "20–120",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&auto=format",
    ],
    description: "Perched over the Arabian Sea, Harbor View serves the finest coastal cuisine in a setting that feels like an exclusive members club. Perfect for leadership team dinners and client entertainment.",
    amenities: ["Sea View", "Private Dining", "Fine Dining Menu", "Sommelier", "Valet", "Corporate Invoice"],
    tags: ["Dinner", "Seafood", "Sea View", "Premium"],
    available: "Available evenings",
    isFeatured: false,
  },
];

const BOOKINGS = [
  { id: "POS-2024-0041", venue: "Skydeck Brewery & Grill", date: "Dec 20, 2024", guests: 35, total: 63000, advance: 6300, status: "Upcoming", type: "Team Dinner" },
  { id: "POS-2024-0029", venue: "Terrace 22 Rooftop", date: "Nov 15, 2024", guests: 20, total: 48000, advance: 4800, status: "Completed", type: "Office Party" },
  { id: "POS-2024-0018", venue: "Olive Garden Private Dining", date: "Oct 08, 2024", guests: 12, total: 14400, advance: 1440, status: "Completed", type: "Team Lunch" },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "HR Director, Swiggy",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&auto=format",
    quote: "PartyOS transformed how we organise team events. What used to take 3 days of emails now takes under 10 minutes. Every single venue has been exceptional.",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    role: "Founder, Growthschool",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
    quote: "The quality of venues is exceptional and the booking process is seamless. We used PartyOS for our annual company offsite—absolutely flawless execution.",
    rating: 5,
  },
  {
    name: "Ananya Patel",
    role: "Executive Assistant, Meesho",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop&auto=format",
    quote: "I book 4–5 team events a month. PartyOS is the only platform that truly understands corporate needs—proper invoices, advance payments, and instant WhatsApp confirmations.",
    rating: 5,
  },
];

const ADMIN_REVENUE = [
  { month: "Jul", revenue: 14.2, bookings: 89 },
  { month: "Aug", revenue: 18.9, bookings: 114 },
  { month: "Sep", revenue: 21.0, bookings: 132 },
  { month: "Oct", revenue: 17.5, bookings: 108 },
  { month: "Nov", revenue: 23.8, bookings: 156 },
  { month: "Dec", revenue: 31.0, bookings: 201 },
];

const LEAD_PIPELINE = [
  {
    stage: "Inquiry", color: "#6366F1",
    leads: [
      { company: "Razorpay", contact: "Rohan K.", team: 45, budget: "₹2,500/pp" },
      { company: "Zepto", contact: "Meera S.", team: 20, budget: "₹1,800/pp" },
    ],
  },
  {
    stage: "Contacted", color: "#F59E0B",
    leads: [
      { company: "PhonePe", contact: "Aditya M.", team: 80, budget: "₹2,000/pp" },
    ],
  },
  {
    stage: "Negotiation", color: "#EC4899",
    leads: [
      { company: "CRED", contact: "Nisha P.", team: 35, budget: "₹3,000/pp" },
    ],
  },
  {
    stage: "Booked", color: "#10B981",
    leads: [
      { company: "Meesho", contact: "Ananya R.", team: 60, budget: "₹2,200/pp" },
    ],
  },
  {
    stage: "Completed", color: "#059669",
    leads: [
      { company: "Swiggy", contact: "Priya S.", team: 120, budget: "₹3,500/pp" },
      { company: "Growthschool", contact: "Rahul M.", team: 30, budget: "₹2,800/pp" },
    ],
  },
];

const FAQs = [
  { q: "How does PartyOS work?", a: "Browse curated venues, select your experience, and confirm your booking in under 5 minutes. We handle all coordination with the venue—you show up and celebrate." },
  { q: "What is the advance payment?", a: "We collect a 10% advance to secure your booking. The balance is settled directly with the venue before or on the event day." },
  { q: "Can I get a GST invoice?", a: "Yes, absolutely. GST invoices are generated automatically for every booking and available to download from your booking history." },
  { q: "What if I need to cancel?", a: "Cancellations more than 7 days before the event receive a full refund of the advance. Within 7 days, the advance is non-refundable." },
  { q: "Do you support large corporate teams?", a: "Yes. We have venues that accommodate 5 to 500+ guests. Use the team size filter to find the right fit for your group." },
];

const CORPORATE_LOGOS = ["Swiggy", "Razorpay", "Meesho", "CRED", "PhonePe", "Zepto", "Growthschool", "Navi"];

// ──────────────────────── UI ATOMS ────────────────────────
function GoldBadge({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide"
      style={{ background: GOLD_LIGHT, color: GOLD }}
    >
      {label}
    </span>
  );
}

function StarRating({ rating, reviews }: { rating: number; reviews?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm">
      <Star size={13} fill={GOLD} color={GOLD} />
      <span className="font-semibold text-gray-900">{rating}</span>
      {reviews !== undefined && <span className="text-gray-400">({reviews.toLocaleString()})</span>}
    </span>
  );
}

function GoldBtn({ children, onClick, className = "", disabled = false }: {
  children: React.ReactNode; onClick?: () => void; className?: string; disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{ background: GOLD }}
    >
      {children}
    </button>
  );
}

function PrimaryBtn({ children, onClick, className = "" }: {
  children: React.ReactNode; onClick?: () => void; className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] ${className}`}
      style={{ background: "#111111" }}
    >
      {children}
    </button>
  );
}

function OutlineBtn({ children, onClick, className = "" }: {
  children: React.ReactNode; onClick?: () => void; className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 ${className}`}
    >
      {children}
    </button>
  );
}

// ──────────────────────── NAVBAR ────────────────────────
function Navbar({
  page, setPage, isLoggedIn, setShowLogin,
}: {
  page: Page; setPage: (p: Page) => void; isLoggedIn: boolean; setShowLogin: (v: boolean) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The home hero is full-bleed film, so the bar rides over it and only
  // takes on a surface once you've scrolled past the headline.
  const onDark = page === "home";

  useEffect(() => {
    if (!onDark) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onDark]);

  const navStyle: React.CSSProperties = onDark
    ? {
        background: scrolled ? "rgba(11,11,12,0.72)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.08)" : "transparent"}`,
      }
    : {
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(11,11,12,0.07)",
      };

  const wordmark = onDark ? "#ffffff" : "#0b0b0c";
  const linkColor = onDark ? "rgba(255,255,255,0.62)" : "#6b6963";

  return (
    <nav
      className={`z-50 transition-[background,border-color] duration-500 ${
        onDark ? "fixed inset-x-0 top-0" : "sticky top-0"
      }`}
      style={navStyle}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[70px] flex items-center justify-between">
        <button onClick={() => setPage("home")} className="p-focus flex items-center gap-3">
          <span
            className="w-9 h-9 rounded-[11px] flex items-center justify-center"
            style={{
              background: P.metal,
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5)",
            }}
          >
            <PartyPopper size={16} color="#241c02" />
          </span>
          <span
            className="font-bold text-[19px] tracking-[-0.02em]"
            style={{ fontFamily: "'Playfair Display', serif", color: wordmark }}
          >
            PartyOS
          </span>
        </button>

        <div className="hidden md:flex items-center gap-9">
          {isLoggedIn && (
            <>
              <button
                onClick={() => setPage("profile")}
                className="p-focus text-sm font-medium transition-opacity hover:opacity-70"
                style={{ color: linkColor }}
              >
                My bookings
              </button>
              <button
                onClick={() => setPage("admin")}
                className="p-focus text-sm font-medium transition-opacity hover:opacity-70"
                style={{ color: linkColor }}
              >
                Admin
              </button>
            </>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <button
              onClick={() => setPage("profile")}
              className="p-focus w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: P.metal, color: "#241c02" }}
            >
              P
            </button>
          ) : (
            <>
              <button
                onClick={() => setShowLogin(true)}
                className="p-focus rounded-xl px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  color: onDark ? "rgba(255,255,255,0.8)" : "#3a3833",
                  border: `1px solid ${onDark ? "rgba(255,255,255,0.16)" : "rgba(11,11,12,0.12)"}`,
                }}
              >
                Log in
              </button>
              <button
                onClick={() => setShowLogin(true)}
                className="p-metal-fill p-focus rounded-xl px-4 py-2 text-sm font-semibold"
                style={{ color: "#241c02" }}
              >
                Sign up free
              </button>
            </>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="p-focus md:hidden p-2 rounded-lg"
          style={{ color: onDark ? "#fff" : "#0b0b0c" }}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div
          className="md:hidden px-4 py-4 space-y-2"
          style={{
            background: onDark ? "rgba(11,11,12,0.96)" : "#fff",
            borderTop: `1px solid ${onDark ? "rgba(255,255,255,0.08)" : "rgba(11,11,12,0.07)"}`,
          }}
        >
          <button
            onClick={() => { setPage("search"); setMenuOpen(false); }}
            className="p-focus block w-full text-left py-2.5 px-3 rounded-xl text-sm"
            style={{ color: onDark ? "rgba(255,255,255,0.8)" : "#3a3833" }}
          >
            Experiences
          </button>
          {isLoggedIn ? (
            <>
              <button
                onClick={() => { setPage("profile"); setMenuOpen(false); }}
                className="p-focus block w-full text-left py-2.5 px-3 rounded-xl text-sm"
                style={{ color: onDark ? "rgba(255,255,255,0.8)" : "#3a3833" }}
              >
                My bookings
              </button>
              <button
                onClick={() => { setPage("admin"); setMenuOpen(false); }}
                className="p-focus block w-full text-left py-2.5 px-3 rounded-xl text-sm"
                style={{ color: onDark ? "rgba(255,255,255,0.8)" : "#3a3833" }}
              >
                Admin dashboard
              </button>
            </>
          ) : (
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => { setShowLogin(true); setMenuOpen(false); }}
                className="p-focus flex-1 rounded-xl py-2.5 text-sm font-medium"
                style={{
                  color: onDark ? "rgba(255,255,255,0.8)" : "#3a3833",
                  border: `1px solid ${onDark ? "rgba(255,255,255,0.16)" : "rgba(11,11,12,0.12)"}`,
                }}
              >
                Log in
              </button>
              <button
                onClick={() => { setShowLogin(true); setMenuOpen(false); }}
                className="p-metal-fill p-focus flex-1 rounded-xl py-2.5 text-sm font-semibold"
                style={{ color: "#241c02" }}
              >
                Sign up
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

// ──────────────────────── SEARCH WIDGET ────────────────────────
function SearchWidget({ onSearch, compact = false }: { onSearch: (q: Record<string, string | number>) => void; compact?: boolean }) {
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [size, setSize] = useState("");
  const [budget, setBudget] = useState(3000);

  const cities = ["Bangalore", "Mumbai", "Gurgaon", "Hyderabad", "Delhi", "Chennai", "Pune"];
  const eventTypes = ["Team Lunch", "Team Dinner", "Office Party", "Rooftop", "Brewery", "Club Night", "Team Outing"];

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-1 bg-white border border-gray-200 rounded-2xl p-2 shadow-sm">
        <select value={city} onChange={e => setCity(e.target.value)} className="flex-1 min-w-[120px] text-sm bg-transparent border-0 outline-none text-gray-700 px-3 py-2">
          <option value="">All cities</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div className="w-px h-6 bg-gray-200 hidden sm:block" />
        <select value={type} onChange={e => setType(e.target.value)} className="flex-1 min-w-[130px] text-sm bg-transparent border-0 outline-none text-gray-700 px-3 py-2">
          <option value="">Any experience</option>
          {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <div className="w-px h-6 bg-gray-200 hidden sm:block" />
        <select value={size} onChange={e => setSize(e.target.value)} className="flex-1 min-w-[110px] text-sm bg-transparent border-0 outline-none text-gray-700 px-3 py-2">
          <option value="">Any size</option>
          {["5-10", "10-20", "20-50", "50-100", "100+"].map(s => <option key={s} value={s}>{s} guests</option>)}
        </select>
        <button onClick={() => onSearch({ city, type, size, budget })} className="rounded-xl px-5 py-2.5 text-white font-semibold text-sm transition-all hover:opacity-90" style={{ background: "#111" }}>
          <Search size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-black/10 p-8 max-w-4xl w-full mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
            <MapPin size={11} style={{ color: GOLD }} /> City
          </label>
          <select value={city} onChange={e => setCity(e.target.value)} className="w-full text-sm font-medium text-gray-900 bg-transparent border-0 border-b-2 border-gray-100 pb-2 outline-none focus:border-[#C9A227] transition-colors appearance-none">
            <option value="">Select city</option>
            {cities.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
            <PartyPopper size={11} style={{ color: GOLD }} /> Event Type
          </label>
          <select value={type} onChange={e => setType(e.target.value)} className="w-full text-sm font-medium text-gray-900 bg-transparent border-0 border-b-2 border-gray-100 pb-2 outline-none focus:border-[#C9A227] transition-colors appearance-none">
            <option value="">Any experience</option>
            {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
            <Users size={11} style={{ color: GOLD }} /> Team Size
          </label>
          <select value={size} onChange={e => setSize(e.target.value)} className="w-full text-sm font-medium text-gray-900 bg-transparent border-0 border-b-2 border-gray-100 pb-2 outline-none focus:border-[#C9A227] transition-colors appearance-none">
            <option value="">Any size</option>
            {["5-10", "10-20", "20-50", "50-100", "100+"].map(s => <option key={s} value={s}>{s} guests</option>)}
          </select>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
            <IndianRupee size={11} style={{ color: GOLD }} /> Budget / person
          </label>
          <input
            type="range" min={500} max={5000} step={100} value={budget}
            onChange={e => setBudget(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: GOLD }}
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>₹500</span>
            <span className="font-bold text-gray-900">₹{budget.toLocaleString()}</span>
            <span>₹5,000</span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={() => onSearch({ city, type, size, budget })}
          className="flex items-center gap-3 px-12 py-4 rounded-2xl text-white font-semibold text-base transition-all hover:opacity-90 active:scale-[0.98] shadow-lg shadow-black/20"
          style={{ background: "#111111" }}
        >
          <Search size={18} /> Find Experiences
        </button>
      </div>
    </div>
  );
}

// ──────────────────────── EXPERIENCE CARD ────────────────────────
function ExperienceCard({ exp, onClick }: { exp: Experience; onClick: () => void }) {
  const [liked, setLiked] = useState(false);

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:shadow-black/8 transition-all duration-300 hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={exp.image}
          alt={exp.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-3 left-3">
          <GoldBadge label={exp.type} />
        </div>
        <button
          onClick={e => { e.stopPropagation(); setLiked(!liked); }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
        >
          <Heart size={14} fill={liked ? "#EF4444" : "none"} color={liked ? "#EF4444" : "#666"} />
        </button>
        <div className="absolute bottom-3 left-3 text-white text-xs font-medium bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
          {exp.available}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-semibold text-gray-900 text-base leading-snug">{exp.name}</h3>
            <p className="text-sm text-gray-400 mt-0.5 flex items-center gap-1">
              <MapPin size={11} /> {exp.location}
            </p>
          </div>
          <StarRating rating={exp.rating} reviews={exp.reviews} />
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xl font-bold text-gray-900">₹{exp.price.toLocaleString()}</span>
            <span className="text-xs text-gray-400 ml-1">/person</span>
          </div>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Users size={11} /> {exp.capacity} guests
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {exp.amenities.slice(0, 3).map(a => (
            <span key={a} className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-500 border border-gray-100">{a}</span>
          ))}
          {exp.amenities.length > 3 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-400 border border-gray-100">+{exp.amenities.length - 3} more</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────── FOOTER ────────────────────────
function Footer({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: GOLD }}>
                <PartyPopper size={15} color="white" />
              </div>
              <span className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>PartyOS</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">Premium corporate experience booking, made effortless.</p>
            <div className="flex gap-3">
              {[Instagram, Linkedin, Globe].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {["How it Works", "Experiences", "Pricing", "Enterprise"].map(item => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {["About", "Blog", "Careers", "Contact"].map(item => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(item => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
            <div className="mt-5">
              <a href="#" className="text-sm font-medium hover:text-white transition-colors" style={{ color: GOLD }}>Become a Partner →</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2024 PartyOS. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Shield size={13} style={{ color: GOLD }} />
            <span>Trusted by 1,200+ corporate teams across India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ──────────────────────── HOME PAGE ────────────────────────
function HomePage({ setPage, setSelectedExp }: { setPage: (p: Page) => void; setSelectedExp: (e: Experience) => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featured = experiences.filter(e => e.isFeatured);

  const openExp = (exp: Experience) => { setSelectedExp(exp); setPage("detail"); };

  return (
    <div style={{ background: P.ink }}>
      <HeroCinematic onSearch={() => setPage("search")} />

      {/* ── Booked by ── */}
      <section className="py-14 lg:py-16" style={{ background: P.bone }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="p-eyebrow text-center" style={{ color: "rgba(11,11,12,0.34)" }}>
            Booked by teams at
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14">
            {CORPORATE_LOGOS.map(logo => (
              <span
                key={logo}
                className="text-lg font-bold tracking-[-0.01em] transition-colors duration-500 hover:text-[rgba(11,11,12,0.55)]"
                style={{ fontFamily: "'Playfair Display', serif", color: "rgba(11,11,12,0.20)" }}
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── The four steps, on a rotating 3D stage ── */}
      <ProcessScroll3D />

      {/* ── Featured venues ── */}
      <FeaturedExperiences
        items={featured}
        onOpen={openExp}
        onViewAll={() => setPage("search")}
      />

      {/* ── Client word ── */}
      <Testimonials items={TESTIMONIALS} />

      {/* ── Numbers ── */}
      <section className="relative pb-24 lg:pb-28" style={{ background: P.ink }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <GoldRule />
          <div className="grid grid-cols-2 gap-y-12 pt-16 md:grid-cols-4">
            {[
              { value: "1,200+", label: "Corporate teams" },
              { value: "500", label: "Curated venues" },
              { value: "12", label: "Cities" },
              { value: "4 min", label: "Average booking time" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.07}>
                <div className="text-center md:text-left">
                  <div
                    className="p-tabular p-metal-text text-[44px] font-bold leading-none sm:text-[54px]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {stat.value}
                  </div>
                  <div className="p-eyebrow mt-4" style={{ color: "rgba(255,255,255,0.38)" }}>
                    {stat.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 lg:py-28" style={{ background: P.bone }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <Eyebrow tone="dark">Before you ask</Eyebrow>
            <h2
              className="mt-6 max-w-lg text-[36px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]"
              style={{ fontFamily: "'Playfair Display', serif", color: "#17161a" }}
            >
              The questions finance always asks
            </h2>
          </Reveal>

          <div className="mt-12">
            {FAQs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={i}
                  style={{
                    borderTop: "1px solid rgba(11,11,12,0.09)",
                    borderBottom:
                      i === FAQs.length - 1 ? "1px solid rgba(11,11,12,0.09)" : undefined,
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="p-focus flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className="text-[17px] font-medium leading-snug sm:text-[19px]"
                      style={{ fontFamily: "'Playfair Display', serif", color: "#17161a" }}
                    >
                      {faq.q}
                    </span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300"
                      style={{
                        background: open ? P.gold : "transparent",
                        border: open ? "none" : "1px solid rgba(11,11,12,0.15)",
                      }}
                      aria-hidden="true"
                    >
                      {open
                        ? <Minus size={14} color="#fff" strokeWidth={2.5} />
                        : <Plus size={14} color="#6b6963" strokeWidth={2.5} />}
                    </span>
                  </button>
                  <div
                    className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
                  >
                    <div className="min-h-0">
                      <p
                        className="max-w-2xl pb-7 pr-12 text-[15px] leading-relaxed"
                        style={{ color: P.slate }}
                      >
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Closing ── */}
      <section className="px-4 pb-24 pt-24 sm:px-6 lg:pb-28" style={{ background: P.bone }}>
        <div className="mx-auto max-w-7xl">
          <div
            className="p-grain relative overflow-hidden rounded-[30px] px-8 py-20 text-center sm:px-16 lg:py-24"
            style={{ background: P.ink }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(201,162,39,0.22), transparent 68%)",
              }}
            />
            <div className="relative">
              <Eyebrow tone="gold" className="justify-center">Ready when you are</Eyebrow>
              <h2
                className="mx-auto mt-7 max-w-2xl text-[38px] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-[54px]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Your next team night,{" "}
                <span className="p-metal-text italic">off your plate</span>
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/55">
                Shortlist a venue in five minutes. Your concierge takes it from there.
              </p>
              <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  onClick={() => setPage("search")}
                  className="p-metal-fill p-focus inline-flex items-center justify-center gap-2.5 rounded-2xl px-9 py-4 text-[15px] font-semibold transition-transform duration-200 active:scale-[0.985]"
                  style={{ color: "#241c02" }}
                >
                  Browse experiences <ArrowRight size={17} />
                </button>
                <a
                  href="tel:+911800000000"
                  className="p-focus inline-flex items-center justify-center gap-2.5 rounded-2xl px-9 py-4 text-[15px] font-medium text-white/75 transition-colors hover:text-white"
                  style={{ border: "1px solid rgba(255,255,255,0.16)" }}
                >
                  <Phone size={15} /> Talk to a concierge
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ──────────────────────── SEARCH PAGE ────────────────────────
function SearchPage({ setPage, setSelectedExp }: { setPage: (p: Page) => void; setSelectedExp: (e: Experience) => void }) {
  const [sortBy, setSortBy] = useState("Recommended");
  const [budgetMax, setBudgetMax] = useState(5000);
  const [typeFilter, setTypeFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = experiences.filter(e => {
    if (e.price > budgetMax) return false;
    if (typeFilter && e.type !== typeFilter) return false;
    if (cityFilter && e.city !== cityFilter) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "Price Low") return a.price - b.price;
    if (sortBy === "Price High") return b.price - a.price;
    if (sortBy === "Highest Rated") return b.rating - a.rating;
    return b.reviews - a.reviews;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <SearchWidget onSearch={() => {}} compact />
      </div>

      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <p className="text-sm text-gray-400">
          <span className="font-semibold text-gray-900">{sorted.length}</span> experiences found
        </p>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowFilters(!showFilters)} className="md:hidden flex items-center gap-2 text-sm border border-gray-200 rounded-xl px-3 py-2 font-medium">
            <Filter size={14} /> Filters
          </button>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white outline-none font-medium">
            {["Recommended", "Price Low", "Price High", "Highest Rated"].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-64 flex-shrink-0`}>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-8 sticky top-24">
            <h3 className="font-bold text-gray-900">Filters</h3>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">Budget / person</label>
              <input type="range" min={500} max={5000} step={100} value={budgetMax} onChange={e => setBudgetMax(Number(e.target.value))} className="w-full mb-2" style={{ accentColor: GOLD }} />
              <div className="flex justify-between text-xs text-gray-400">
                <span>₹500</span>
                <span className="font-bold text-gray-900">Up to ₹{budgetMax.toLocaleString()}</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">Experience Type</label>
              <div className="space-y-2.5">
                {["", "Team Lunch", "Team Dinner", "Office Party", "Rooftop", "Brewery", "Club Night"].map(t => (
                  <label key={t} className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="type" value={t} checked={typeFilter === t} onChange={() => setTypeFilter(t)} className="mt-0.5" style={{ accentColor: GOLD }} />
                    <span className="text-sm text-gray-700">{t || "Any experience"}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">City</label>
              <div className="space-y-2.5">
                {["", "Bangalore", "Mumbai", "Gurgaon", "Hyderabad"].map(c => (
                  <label key={c} className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="city" value={c} checked={cityFilter === c} onChange={() => setCityFilter(c)} style={{ accentColor: GOLD }} />
                    <span className="text-sm text-gray-700">{c || "Any city"}</span>
                  </label>
                ))}
              </div>
            </div>

            <button onClick={() => { setBudgetMax(5000); setTypeFilter(""); setCityFilter(""); }} className="text-xs text-gray-400 hover:text-gray-700 transition-colors font-medium underline underline-offset-2">
              Clear all filters
            </button>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {sorted.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-4xl mb-4">🔍</p>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No experiences found</h3>
              <p className="text-gray-400 text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {sorted.map(exp => (
                <ExperienceCard key={exp.id} exp={exp} onClick={() => { setSelectedExp(exp); setPage("detail"); }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────── DETAIL PAGE ────────────────────────
function DetailPage({ exp, setPage, isLoggedIn, setShowLogin }: {
  exp: Experience; setPage: (p: Page) => void; isLoggedIn: boolean; setShowLogin: (v: boolean) => void;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [guests, setGuests] = useState(20);
  const [selectedPkg, setSelectedPkg] = useState(0);

  const packages = [
    { name: "Standard", price: exp.price, includes: ["Welcome Drinks", "3-Course Meal", "Soft Beverages", "Venue Décor"] },
    { name: "Premium", price: Math.round(exp.price * 1.4), includes: ["Open Bar (4 hrs)", "4-Course Meal", "Live Music", "Custom Décor", "Dedicated Host"] },
    { name: "Elite", price: Math.round(exp.price * 1.9), includes: ["Unlimited Premium Bar", "5-Course Gourmet", "Live Band", "Photography", "Valet", "GST Invoice", "Customised Menu"] },
  ];

  const pkg = packages[selectedPkg];
  const subtotal = pkg.price * guests;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + taxes;
  const advance = Math.round(total * 0.1);

  const handleBook = () => {
    if (!isLoggedIn) setShowLogin(true);
    else setPage("review");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => setPage("search")} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-800 mb-6 transition-colors font-medium">
        <ChevronLeft size={15} /> Back to search
      </button>

      <div className="lg:grid lg:grid-cols-[1fr_360px] gap-12">
        <div>
          {/* Gallery */}
          <div className="mb-8">
            <div className="rounded-2xl aspect-[16/9] overflow-hidden bg-gray-100 mb-3">
              <img src={exp.images[activeImage]} alt={exp.name} className="w-full h-full object-cover" />
            </div>
            {exp.images.length > 1 && (
              <div className="flex gap-3">
                {exp.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImage(i)} className={`flex-1 aspect-[3/2] rounded-xl overflow-hidden border-2 transition-all ${activeImage === i ? "border-[#C9A227] scale-[0.98]" : "border-transparent opacity-70 hover:opacity-100"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Overview */}
          <div className="mb-8 pb-8 border-b border-gray-100">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {exp.tags.slice(0, 3).map(t => <GoldBadge key={t} label={t} />)}
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{exp.name}</h1>
                <p className="text-gray-400 mt-2 flex items-center gap-1.5 text-sm"><MapPin size={13} /> {exp.location}</p>
              </div>
              <StarRating rating={exp.rating} reviews={exp.reviews} />
            </div>
            <p className="text-gray-600 leading-relaxed">{exp.description}</p>
          </div>

          {/* Amenities */}
          <div className="mb-8 pb-8 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>What's Included</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {exp.amenities.map(a => (
                <div key={a} className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <Check size={13} style={{ color: GOLD }} />
                  <span className="text-sm text-gray-700">{a}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Packages */}
          <div className="mb-8 pb-8 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>Select a Package</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {packages.map((p, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedPkg(i)}
                  className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${selectedPkg === i ? "border-[#C9A227]" : "border-gray-100 hover:border-gray-300"}`}
                  style={selectedPkg === i ? { background: `${GOLD_LIGHT}55` } : {}}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-gray-900">{p.name}</span>
                    {selectedPkg === i && <Check size={15} style={{ color: GOLD }} />}
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-3">
                    ₹{p.price.toLocaleString()}<span className="text-xs font-normal text-gray-400">/pp</span>
                  </div>
                  <ul className="space-y-1.5">
                    {p.includes.map(item => (
                      <li key={item} className="text-xs text-gray-500 flex items-center gap-1.5">
                        <span style={{ color: GOLD }}>✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="mb-8 pb-8 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>Guest Reviews</h2>
            <div className="space-y-6">
              {[
                { name: "Kavya R.", date: "Nov 2024", rating: 5, text: "Absolutely outstanding! The team was blown away by the venue and service. Will definitely book again for our next team event." },
                { name: "Sid M.", date: "Oct 2024", rating: 5, text: "Seamless booking process and the event was flawless. The dedicated host made sure everything ran perfectly." },
                { name: "Preet K.", date: "Sep 2024", rating: 4, text: "Great ambiance and food quality. Parking could be better, but overall a memorable experience for the team." },
              ].map((review, i) => (
                <div key={i} className="pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500">{review.name[0]}</div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                        <p className="text-xs text-gray-400">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">{Array.from({ length: review.rating }).map((_, j) => <Star key={j} size={12} fill={GOLD} color={GOLD} />)}</div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{review.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Cancellation */}
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Shield size={15} style={{ color: GOLD }} /> Cancellation Policy</h3>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><Check size={14} className="mt-0.5 flex-shrink-0 text-green-500" /> Free cancellation up to 7 days before the event — full advance refund</li>
              <li className="flex items-start gap-2"><Check size={14} className="mt-0.5 flex-shrink-0 text-yellow-500" /> 50% advance refund for cancellations 3–7 days before</li>
              <li className="flex items-start gap-2"><X size={14} className="mt-0.5 flex-shrink-0 text-red-400" /> No refund for cancellations within 72 hours of the event</li>
            </ul>
          </div>
        </div>

        {/* Sticky Booking Widget */}
        <div className="mt-8 lg:mt-0">
          <div className="sticky top-24 bg-white border border-gray-200 rounded-3xl p-7 shadow-2xl shadow-black/8">
            <div className="flex items-baseline justify-between mb-1">
              <span className="text-3xl font-bold text-gray-900">₹{pkg.price.toLocaleString()}</span>
              <span className="text-sm text-gray-400">/person</span>
            </div>
            <div className="mb-6"><StarRating rating={exp.rating} reviews={exp.reviews} /></div>

            <div className="space-y-4 mb-5">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Guests</label>
                <div className="flex items-center gap-4 border border-gray-200 rounded-xl p-3">
                  <button onClick={() => setGuests(Math.max(5, guests - 5))} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="flex-1 text-center font-bold text-xl">{guests}</span>
                  <button onClick={() => setGuests(guests + 5)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Package</label>
                <select value={selectedPkg} onChange={e => setSelectedPkg(Number(e.target.value))} className="w-full border border-gray-200 rounded-xl p-3 text-sm font-medium outline-none focus:border-[#C9A227] transition-colors">
                  {packages.map((p, i) => <option key={i} value={i}>{p.name} — ₹{p.price.toLocaleString()}/pp</option>)}
                </select>
              </div>
            </div>

            <div className="rounded-2xl p-4 space-y-2.5 mb-5" style={{ background: "#F9F7F3" }}>
              <div className="flex justify-between text-sm text-gray-500">
                <span>₹{pkg.price.toLocaleString()} × {guests} guests</span>
                <span className="font-medium text-gray-900">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>GST (18%)</span>
                <span className="font-medium text-gray-900">₹{taxes.toLocaleString()}</span>
              </div>
              <div className="border-t border-gray-200 pt-2.5 flex justify-between font-bold">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-bold pt-1" style={{ color: GOLD }}>
                <span>10% Advance Due</span>
                <span>₹{advance.toLocaleString()}</span>
              </div>
            </div>

            <GoldBtn onClick={handleBook} className="w-full py-4 text-base">
              Book This Experience
            </GoldBtn>
            <p className="text-xs text-center text-gray-400 mt-3">Free cancellation up to 7 days before.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────── LOGIN MODAL ────────────────────────
function LoginModal({ onClose, onLogin }: { onClose: () => void; onLogin: () => void }) {
  const [mode, setMode] = useState<"otp" | "email">("otp");
  const [step, setStep] = useState<"input" | "verify">("input");
  const [value, setValue] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl">
        <button onClick={onClose} className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
          <X size={15} />
        </button>

        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: GOLD_LIGHT }}>
            <PartyPopper size={26} style={{ color: GOLD }} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            {step === "input" ? "Welcome to PartyOS" : "Verify Your Identity"}
          </h2>
          <p className="text-sm text-gray-400 mt-2">
            {step === "input" ? "Sign in or create your account" : `We sent a code to ${value}`}
          </p>
        </div>

        {step === "input" ? (
          <div className="space-y-5">
            <div className="flex rounded-xl bg-gray-100 p-1">
              {(["otp", "email"] as const).map(m => (
                <button key={m} onClick={() => setMode(m)} className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${mode === m ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"}`}>
                  {m === "otp" ? "Mobile OTP" : "Email"}
                </button>
              ))}
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">{mode === "otp" ? "Mobile Number" : "Email Address"}</label>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:border-[#C9A227] transition-colors">
                {mode === "otp" && <span className="px-3 text-sm text-gray-400 border-r border-gray-200 py-3.5 bg-gray-50">+91</span>}
                <input
                  type={mode === "otp" ? "tel" : "email"}
                  value={value}
                  onChange={e => setValue(e.target.value)}
                  placeholder={mode === "otp" ? "98765 43210" : "you@company.com"}
                  className="flex-1 px-4 py-3.5 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Priya Sharma" className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#C9A227] transition-colors" />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Company</label>
              <input value={company} onChange={e => setCompany(e.target.value)} placeholder="Swiggy" className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#C9A227] transition-colors" />
            </div>

            <GoldBtn onClick={() => value && setStep("verify")} className="w-full py-4">
              Send OTP <ArrowRight size={16} />
            </GoldBtn>
            <p className="text-xs text-center text-gray-400">
              By continuing you agree to our{" "}
              <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>
            </p>
          </div>
        ) : (
          <div className="space-y-7">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5 block text-center">Enter 4-digit OTP</label>
              <div className="flex justify-center gap-3">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={e => { const next = [...otp]; next[i] = e.target.value; setOtp(next); }}
                    className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-200 rounded-xl outline-none focus:border-[#C9A227] transition-colors"
                  />
                ))}
              </div>
            </div>
            <GoldBtn onClick={() => { onLogin(); onClose(); }} className="w-full py-4">
              Verify & Continue <Check size={16} />
            </GoldBtn>
            <button onClick={() => setStep("input")} className="text-sm text-center w-full text-gray-400 hover:text-gray-700 transition-colors">
              ← Change {mode === "otp" ? "number" : "email"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ──────────────────────── BOOKING REVIEW ────────────────────────
function BookingReviewPage({ exp, setPage }: { exp: Experience; setPage: (p: Page) => void }) {
  const [copied, setCopied] = useState(false);
  const guests = 20;
  const pkgPrice = Math.round(exp.price * 1.4);
  const subtotal = pkgPrice * guests;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + taxes;
  const advance = Math.round(total * 0.1);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <button onClick={() => setPage("detail")} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-800 mb-8 transition-colors font-medium">
        <ChevronLeft size={15} /> Back to venue
      </button>

      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Review Your Booking</h1>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-8">
        <div className="space-y-5">
          {/* Venue Card */}
          <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
            <div className="h-36 overflow-hidden bg-gray-100">
              <img src={exp.image} alt={exp.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <h2 className="font-bold text-lg text-gray-900">{exp.name}</h2>
              <p className="text-sm text-gray-400 flex items-center gap-1 mt-1"><MapPin size={12} /> {exp.location}</p>
              <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-gray-100">
                <div><p className="text-xs text-gray-400">Package</p><p className="text-sm font-bold mt-0.5">Premium</p></div>
                <div><p className="text-xs text-gray-400">Guests</p><p className="text-sm font-bold mt-0.5">{guests} people</p></div>
                <div><p className="text-xs text-gray-400">Date</p><p className="text-sm font-bold mt-0.5">Dec 20, 2024</p></div>
              </div>
            </div>
          </div>

          {/* Cancellation */}
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
            <h3 className="font-bold text-sm text-gray-900 mb-2 flex items-center gap-2"><Shield size={14} style={{ color: GOLD }} /> Cancellation Policy</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Free cancellation until Dec 13, 2024. After that, the 10% advance is non-refundable.</p>
          </div>

          {/* Share */}
          <div className="p-5 rounded-2xl bg-white border border-gray-100">
            <h3 className="font-bold text-sm text-gray-900 mb-2 flex items-center gap-2"><Share2 size={14} /> Share with your team</h3>
            <p className="text-xs text-gray-400 mb-4">Share event details only — negotiated pricing is never included in shared links.</p>
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:bg-green-50 hover:border-green-200 transition-colors">
                <MessageCircle size={15} className="text-green-600" /> WhatsApp
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:bg-blue-50 hover:border-blue-200 transition-colors">
                <Mail size={15} className="text-blue-600" /> Email
              </button>
              <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors">
                {copied ? <Check size={15} className="text-green-500" /> : <Copy size={15} />}
                {copied ? "Copied!" : "Copy Link"}
              </button>
            </div>
          </div>
        </div>

        {/* Price Summary */}
        <div>
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="font-bold text-gray-900 mb-5">Price Breakdown</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">₹{pkgPrice.toLocaleString()} × {guests} guests</span>
                <span className="font-medium">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">GST (18%)</span>
                <span className="font-medium">₹{taxes.toLocaleString()}</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-xl" style={{ background: GOLD_LIGHT }}>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold" style={{ color: GOLD }}>Advance (10%)</span>
                <span className="font-bold text-xl" style={{ color: GOLD }}>₹{advance.toLocaleString()}</span>
              </div>
              <p className="text-xs mt-1" style={{ color: "#9A7B19" }}>Balance due before/on event day</p>
            </div>

            <GoldBtn onClick={() => setPage("payment")} className="w-full py-4 mt-5">
              Pay ₹{advance.toLocaleString()} Now
            </GoldBtn>
            <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-gray-400">
              <Shield size={11} /> Secured by Razorpay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────── PAYMENT PAGE ────────────────────────
function PaymentPage({ setPage }: { setPage: (p: Page) => void }) {
  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);
  const advance = 9017;

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setPage("confirmation"); }, 2200);
  };

  const paymentMethods = [
    { id: "upi", label: "UPI", desc: "GPay, PhonePe, Paytm", icon: Zap },
    { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay", icon: CreditCard },
    { id: "netbanking", label: "Net Banking", desc: "All major banks supported", icon: Building2 },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-12">
      <button onClick={() => setPage("review")} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-800 mb-8 transition-colors font-medium">
        <ChevronLeft size={15} /> Back to review
      </button>

      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Secure Payment</h1>
      <p className="text-gray-400 text-sm mb-8">Pay your 10% advance to lock in your booking</p>

      <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-7">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-400">Booking ID</span>
          <span className="text-sm font-bold text-gray-900 font-mono">POS-2024-0042</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Amount Due</span>
          <span className="text-2xl font-bold" style={{ color: GOLD }}>₹{advance.toLocaleString()}</span>
        </div>
      </div>

      <div className="space-y-3 mb-7">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Payment Method</p>
        {paymentMethods.map(m => (
          <label key={m.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${method === m.id ? "border-[#C9A227]" : "border-gray-100 hover:border-gray-200"}`} style={method === m.id ? { background: `${GOLD_LIGHT}55` } : {}}>
            <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} style={{ accentColor: GOLD }} />
            <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center">
              <m.icon size={19} className="text-gray-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">{m.label}</p>
              <p className="text-xs text-gray-400">{m.desc}</p>
            </div>
          </label>
        ))}
      </div>

      {method === "upi" && (
        <div className="mb-7">
          <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">UPI ID</label>
          <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#C9A227] transition-colors" />
        </div>
      )}

      <GoldBtn onClick={handlePay} disabled={processing} className="w-full py-4 text-base">
        {processing ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin block" />
            Processing...
          </span>
        ) : (
          <><Shield size={16} /> Pay ₹{advance.toLocaleString()} Securely</>
        )}
      </GoldBtn>
      <p className="text-xs text-center text-gray-400 mt-4">256-bit SSL encryption · Powered by Razorpay</p>
    </div>
  );
}

// ──────────────────────── CONFIRMATION PAGE ────────────────────────
function ConfirmationPage({ exp, setPage }: { exp: Experience; setPage: (p: Page) => void }) {
  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: GOLD_LIGHT }}>
        <Check size={42} style={{ color: GOLD }} strokeWidth={2.5} />
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>You're Confirmed!</h1>
      <p className="text-gray-500 mb-1">Booking ID: <span className="font-bold text-gray-900 font-mono">POS-2024-0042</span></p>
      <p className="text-sm text-gray-400 mb-10">Confirmation sent to your email and WhatsApp</p>

      <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 text-left space-y-3">
        {[
          { label: "Venue", value: exp.name },
          { label: "Location", value: exp.location },
          { label: "Date", value: "Friday, December 20, 2024" },
          { label: "Time", value: "7:30 PM onwards" },
          { label: "Guests", value: "20 people" },
          { label: "Package", value: "Premium" },
          { label: "Advance Paid", value: "₹9,017" },
          { label: "Balance Due", value: "₹81,153 (on event day)" },
        ].map(item => (
          <div key={item.label} className="flex justify-between text-sm">
            <span className="text-gray-400">{item.label}</span>
            <span className="font-semibold text-gray-900 text-right ml-4">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <OutlineBtn onClick={() => {}} className="flex-1">
          <Download size={15} /> Download Invoice
        </OutlineBtn>
        <OutlineBtn onClick={() => {}} className="flex-1">
          <Calendar size={15} /> Add to Calendar
        </OutlineBtn>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-green-200 text-green-700 text-sm font-semibold hover:bg-green-50 transition-colors">
          <MessageCircle size={15} /> WhatsApp Update
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-blue-200 text-blue-700 text-sm font-semibold hover:bg-blue-50 transition-colors">
          <Share2 size={15} /> Share with Team
        </button>
      </div>

      <PrimaryBtn onClick={() => setPage("profile")} className="w-full py-4 text-base">
        View Booking History
      </PrimaryBtn>
    </div>
  );
}

// ──────────────────────── PROFILE PAGE ────────────────────────
function ProfilePage({ setPage }: { setPage: (p: Page) => void }) {
  const [activeTab, setActiveTab] = useState("bookings");
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSms, setNotifSms] = useState(true);
  const [notifWa, setNotifWa] = useState(true);

  const tabs = [
    { id: "bookings", label: "Booking History" },
    { id: "saved", label: "Saved Venues" },
    { id: "rewards", label: "Rewards" },
    { id: "settings", label: "Settings" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10 p-7 bg-white border border-gray-100 rounded-3xl">
        <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-white flex-shrink-0" style={{ background: `linear-gradient(135deg, ${GOLD}, #9A7B19)`, fontFamily: "'Playfair Display', serif" }}>
          P
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Priya Sharma</h1>
          <p className="text-gray-400 text-sm">HR Director · Swiggy</p>
          <div className="flex flex-wrap gap-4 mt-2">
            <span className="text-xs text-gray-400 flex items-center gap-1"><Mail size={11} /> priya@swiggy.com</span>
            <span className="text-xs text-gray-400 flex items-center gap-1"><Phone size={11} /> +91 98765 43210</span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold" style={{ background: GOLD_LIGHT, color: GOLD }}>
            <Award size={14} /> Gold Member
          </div>
          <p className="text-xs text-gray-400 mt-2">3 bookings · 1,850 pts</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 mb-8 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-3 text-sm font-semibold whitespace-nowrap border-b-2 -mb-px transition-colors ${activeTab === tab.id ? "border-gray-900 text-gray-900" : "border-transparent text-gray-400 hover:text-gray-700"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "bookings" && (
        <div className="space-y-4">
          {BOOKINGS.map(b => (
            <div key={b.id} className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-900">{b.venue}</h3>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${b.status === "Upcoming" ? "bg-green-100 text-green-700" : b.status === "Completed" ? "bg-gray-100 text-gray-600" : "bg-red-100 text-red-600"}`}>
                    {b.status}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{b.type} · {b.date} · {b.guests} guests</p>
                <p className="text-xs text-gray-300 mt-1 font-mono">{b.id}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900 text-lg">₹{b.total.toLocaleString()}</p>
                <p className="text-xs text-gray-400">Advance: ₹{b.advance.toLocaleString()}</p>
                <button className="mt-2 text-xs font-semibold underline text-gray-400 hover:text-gray-700 transition-colors">View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "saved" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {experiences.slice(0, 4).map(exp => (
            <div key={exp.id} className="flex gap-4 p-4 bg-white border border-gray-100 rounded-2xl items-center hover:shadow-md transition-shadow cursor-pointer">
              <img src={exp.image} alt={exp.name} className="w-20 h-16 rounded-xl object-cover flex-shrink-0 bg-gray-100" />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm text-gray-900 truncate">{exp.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{exp.location}</p>
                <p className="text-sm font-bold mt-1" style={{ color: GOLD }}>₹{exp.price.toLocaleString()}/person</p>
              </div>
              <Heart size={16} fill="#EF4444" color="#EF4444" className="flex-shrink-0" />
            </div>
          ))}
        </div>
      )}

      {activeTab === "rewards" && (
        <div className="space-y-6">
          <div className="rounded-3xl p-8 text-white" style={{ background: "#111111" }}>
            <p className="text-sm text-gray-500 mb-1">Your Balance</p>
            <div className="text-6xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: GOLD }}>1,850</div>
            <p className="text-sm text-gray-500 mb-6">PartyOS Points</p>
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/10">
              {[{ label: "Total Bookings", value: "3" }, { label: "Membership", value: "Gold" }, { label: "To Platinum", value: "2 more" }].map(s => (
                <div key={s.label}>
                  <p className="text-xs text-gray-500">{s.label}</p>
                  <p className="font-bold text-white mt-1">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "₹500 Coupon", desc: "Redeemable on next booking", icon: Gift, tag: "Valid till Dec 31" },
              { title: "Priority Support", desc: "Gold member benefit", icon: Zap, tag: "Active" },
              { title: "Referral Code: PRIYA50", desc: "₹500 off for friends", icon: Share2, tag: "Share & earn" },
              { title: "Free Upgrade Voucher", desc: "1 package upgrade", icon: Award, tag: "5th booking reward" },
            ].map(perk => (
              <div key={perk.title} className="p-5 bg-white border border-gray-100 rounded-2xl flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: GOLD_LIGHT }}>
                  <perk.icon size={18} style={{ color: GOLD }} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{perk.title}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{perk.desc}</p>
                  <p className="text-xs font-semibold mt-1.5" style={{ color: GOLD }}>{perk.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "settings" && (
        <div className="space-y-5 max-w-lg">
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 mb-5">Notification Preferences</h3>
            <div className="space-y-5">
              {[
                { label: "Email Notifications", val: notifEmail, set: setNotifEmail },
                { label: "SMS Notifications", val: notifSms, set: setNotifSms },
                { label: "WhatsApp Updates", val: notifWa, set: setNotifWa },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 font-medium">{item.label}</span>
                  <button
                    onClick={() => item.set(!item.val)}
                    className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${item.val ? "" : "bg-gray-200"}`}
                    style={item.val ? { background: GOLD } : {}}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${item.val ? "right-0.5" : "left-0.5"}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 mb-5">Linked Accounts</h3>
            <div className="space-y-4">
              {[
                { label: "LinkedIn", icon: Linkedin, connected: true },
                { label: "Instagram", icon: Instagram, connected: false },
                { label: "Google", icon: Globe, connected: true },
              ].map(acc => (
                <div key={acc.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <acc.icon size={17} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">{acc.label}</span>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full cursor-pointer ${acc.connected ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
                    {acc.connected ? "Connected" : "Connect"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 mb-4">Referral Code</h3>
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100">
              <span className="font-mono font-bold text-xl text-gray-900 flex-1">PRIYA50</span>
              <button className="text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style={{ background: GOLD }}>Copy</button>
            </div>
            <p className="text-xs text-gray-400 mt-2">Share with colleagues — they get ₹500 off, you earn 200 points.</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────── ADMIN DASHBOARD ────────────────────────
function AdminDashboard({ setPage }: { setPage: (p: Page) => void }) {
  const [activeSection, setActiveSection] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart2 },
    { id: "leads", label: "Leads", icon: TrendingUp },
    { id: "bookings", label: "Bookings", icon: Calendar },
    { id: "analytics", label: "Analytics", icon: BarChart2 },
    { id: "customers", label: "Customers", icon: Users },
    { id: "venues", label: "Venues", icon: Building2 },
    { id: "payments", label: "Payments", icon: CreditCard },
  ];

  const statsData = [
    { label: "Total Leads", value: "61", delta: "+12% this week", icon: TrendingUp, color: "#6366F1" },
    { label: "Bookings Today", value: "8", delta: "+3 vs yesterday", icon: Check, color: GOLD },
    { label: "Revenue (Dec)", value: "₹31L", delta: "+23% vs Nov", icon: IndianRupee, color: "#10B981" },
    { label: "Pending Payments", value: "₹4.2L", delta: "5 bookings", icon: CreditCard, color: "#F59E0B" },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-[#111111] hidden md:flex flex-col min-h-screen">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: GOLD }}>
              <PartyPopper size={13} color="white" />
            </div>
            <span className="text-white font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>PartyOS Admin</span>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeSection === item.id ? "text-white" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              style={activeSection === item.id ? { background: "rgba(201,162,39,0.15)", color: GOLD } : {}}
            >
              <item.icon size={15} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button onClick={() => setPage("home")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:text-white hover:bg-white/5 transition-all font-medium">
            <LogOut size={15} /> Exit Admin
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto min-h-screen" style={{ background: "#F5F4F0" }}>
        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                {navItems.find(n => n.id === activeSection)?.label ?? "Dashboard"}
              </h1>
              <p className="text-sm text-gray-400 mt-0.5">Saturday, December 14, 2024</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                <Bell size={15} className="text-gray-600" />
              </button>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ background: GOLD }}>A</div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
            {statsData.map(stat => (
              <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{stat.label}</span>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: stat.color + "18" }}>
                    <stat.icon size={15} style={{ color: stat.color }} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.delta}</p>
              </div>
            ))}
          </div>

          {/* Dashboard view */}
          {activeSection === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100">
                  <h2 className="font-bold text-gray-900 mb-6 text-sm uppercase tracking-wide">Revenue Trend (₹ Lakhs)</h2>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={ADMIN_REVENUE} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                      <defs>
                        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={GOLD} stopOpacity={0.25} />
                          <stop offset="95%" stopColor={GOLD} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#999" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "#999" }} axisLine={false} tickLine={false} />
                      <Tooltip formatter={(v: number) => [`₹${v}L`, "Revenue"]} contentStyle={{ borderRadius: 12, border: "1px solid #eee", fontSize: 12 }} />
                      <Area type="monotone" dataKey="revenue" stroke={GOLD} strokeWidth={2.5} fill="url(#goldGrad)" dot={false} activeDot={{ r: 5, fill: GOLD }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h2 className="font-bold text-gray-900 mb-6 text-sm uppercase tracking-wide">Monthly Bookings</h2>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={ADMIN_REVENUE} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#999" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "#999" }} axisLine={false} tickLine={false} />
                      <Tooltip formatter={(v: number) => [v, "Bookings"]} contentStyle={{ borderRadius: 12, border: "1px solid #eee", fontSize: 12 }} />
                      <Bar dataKey="bookings" fill="#111111" radius={[5, 5, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bookings table */}
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="font-bold text-gray-900">Recent Bookings</h2>
                  <button className="text-sm font-medium text-gray-400 hover:text-gray-700 transition-colors">View all →</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100">
                        {["Booking ID", "Company", "Venue", "Date", "Amount", "Status"].map(col => (
                          <th key={col} className={`px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 ${col === "Amount" ? "text-right" : "text-left"}`}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: "POS-0042", company: "Swiggy", venue: "Skydeck Brewery", date: "Dec 20", amount: "₹90,170", status: "Confirmed" },
                        { id: "POS-0041", company: "CRED", venue: "Grand Ballroom", date: "Dec 22", amount: "₹2,14,000", status: "Pending" },
                        { id: "POS-0040", company: "Razorpay", venue: "Terrace 22", date: "Dec 18", amount: "₹67,200", status: "Confirmed" },
                        { id: "POS-0039", company: "PhonePe", venue: "Social District", date: "Dec 15", amount: "₹1,10,000", status: "Cancelled" },
                      ].map(row => (
                        <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4 font-mono text-xs text-gray-400">{row.id}</td>
                          <td className="px-6 py-4 font-bold text-gray-900">{row.company}</td>
                          <td className="px-6 py-4 text-gray-600">{row.venue}</td>
                          <td className="px-6 py-4 text-gray-400">{row.date}</td>
                          <td className="px-6 py-4 text-right font-bold text-gray-900">{row.amount}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${row.status === "Confirmed" ? "bg-green-100 text-green-700" : row.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600"}`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Leads pipeline */}
          {activeSection === "leads" && (
            <div>
              <div className="overflow-x-auto">
                <div className="flex gap-4 min-w-max pb-4">
                  {LEAD_PIPELINE.map(col => (
                    <div key={col.stage} className="w-56 bg-white rounded-2xl border border-gray-100 overflow-hidden flex-shrink-0">
                      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{col.stage}</span>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full text-white" style={{ background: col.color }}>
                          {col.leads.length}
                        </span>
                      </div>
                      <div className="p-3 space-y-3">
                        {col.leads.map((lead, i) => (
                          <div key={i} className="p-3.5 rounded-xl border border-gray-100 hover:shadow-sm transition-shadow cursor-pointer">
                            <p className="text-sm font-bold text-gray-900">{lead.company}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{lead.contact}</p>
                            <div className="flex items-center justify-between mt-2.5">
                              <span className="text-xs text-gray-400"><Users size={10} className="inline mr-1" />{lead.team}</span>
                              <span className="text-xs font-bold" style={{ color: GOLD }}>{lead.budget}</span>
                            </div>
                          </div>
                        ))}
                        <button className="w-full py-2 rounded-xl border-2 border-dashed border-gray-100 text-xs text-gray-300 hover:border-gray-200 hover:text-gray-400 transition-colors font-medium">
                          + Add Lead
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Analytics */}
          {activeSection === "analytics" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Conversion Rate", value: "38%", trend: "↑ +5%" },
                  { label: "Avg. Booking Value", value: "₹89K", trend: "↑ +12%" },
                  { label: "Repeat Customers", value: "42%", trend: "↑ +8%" },
                  { label: "Satisfaction Score", value: "4.8/5", trend: "→ Stable" },
                ].map(m => (
                  <div key={m.label} className="bg-white rounded-2xl p-5 border border-gray-100">
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-3">{m.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{m.value}</p>
                    <p className="text-xs text-green-600 font-semibold mt-1">{m.trend}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-6 text-sm uppercase tracking-wide">Revenue by Month (₹ Lakhs)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={ADMIN_REVENUE} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                    <defs>
                      <linearGradient id="goldGrad2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={GOLD} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={GOLD} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#999" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "#999" }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(v: number) => [`₹${v}L`, "Revenue"]} contentStyle={{ borderRadius: 12, border: "1px solid #eee", fontSize: 12 }} />
                    <Area type="monotone" dataKey="revenue" stroke={GOLD} strokeWidth={3} fill="url(#goldGrad2)" dot={{ r: 5, fill: GOLD, strokeWidth: 0 }} activeDot={{ r: 7 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Other sections */}
          {["bookings", "customers", "venues", "payments"].includes(activeSection) && (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
              <p className="text-5xl mb-5">📋</p>
              <h3 className="font-bold text-xl text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {navItems.find(n => n.id === activeSection)?.label} Management
              </h3>
              <p className="text-sm text-gray-400 max-w-sm mx-auto">This section is ready for your data integration. Connect your backend to populate live records.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ──────────────────────── APP ────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [selectedExp, setSelectedExp] = useState<Experience>(experiences[0]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [page]);

  const isAdmin = page === "admin";
  const showFooter = !isAdmin && page !== "confirmation";

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {!isAdmin && (
        <Navbar page={page} setPage={setPage} isLoggedIn={isLoggedIn} setShowLogin={setShowLogin} />
      )}

      <main>
        {page === "home" && <HomePage setPage={setPage} setSelectedExp={setSelectedExp} />}
        {page === "search" && <SearchPage setPage={setPage} setSelectedExp={setSelectedExp} />}
        {page === "detail" && <DetailPage exp={selectedExp} setPage={setPage} isLoggedIn={isLoggedIn} setShowLogin={setShowLogin} />}
        {page === "review" && <BookingReviewPage exp={selectedExp} setPage={setPage} />}
        {page === "payment" && <PaymentPage setPage={setPage} />}
        {page === "confirmation" && <ConfirmationPage exp={selectedExp} setPage={setPage} />}
        {page === "profile" && <ProfilePage setPage={setPage} />}
        {page === "admin" && <AdminDashboard setPage={setPage} />}
      </main>

      {showFooter && <Footer setPage={setPage} />}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLogin={() => {
            setIsLoggedIn(true);
            setShowLogin(false);
          }}
        />
      )}
    </div>
  );
}
