import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Car,
  Clock,
  FileSignature,
  Hospital,
  Hotel,
  Mail,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import heroImage from "@/assets/vegas-night.jpg";
import { CallButtons } from "@/components/CallToAction";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { RequestForm } from "@/components/RequestForm";
import { AgreedUpfrontNote, PriceTable } from "@/components/PriceTable";
import { BUSINESS, NOTARY_FEES, TRAVEL_FEES } from "@/lib/business";

const DESCRIPTION =
  "24-hour mobile notary public in Las Vegas. We come to your home, hotel, hospital or office — day or night. Call 702-292-2613.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "24/7 Vegas Mobile Notary — Las Vegas Notary, Open 24 Hours" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "24/7 Vegas Mobile Notary — Open 24 Hours" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const documents = [
  "Acknowledgments",
  "Jurats & affidavits",
  "Oaths & affirmations",
  "Certified copies",
  "Powers of attorney",
  "Real estate & loan documents",
  "Travel consent letters",
  "Vehicle title transfers",
];

const places = [
  {
    icon: Hotel,
    label: "Hotels & casinos",
    text: "On the Strip, Downtown or off-Strip — we meet you in the lobby or your room.",
  },
  {
    icon: Hospital,
    label: "Hospitals & care homes",
    text: "Bedside signings handled with patience and care.",
  },
  {
    icon: Building2,
    label: "Homes & offices",
    text: "Your kitchen table or conference room, on your schedule.",
  },
  {
    icon: Car,
    label: "Anywhere in the valley",
    text: "Las Vegas, Henderson, North Las Vegas, Summerlin and beyond.",
  },
];

const steps = [
  { title: "Call or text", text: "Tell us what you need signed and where you are." },
  { title: "We come to you", text: "A commissioned Nevada notary heads your way — any hour." },
  { title: "Sign & stamp", text: "Show a valid photo ID, sign, and you're done." },
];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-background/60 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            <Clock className="size-4" aria-hidden /> Open 24 hours · 7 days
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-6xl leading-[0.95] tracking-wide text-foreground sm:text-8xl">
            The notary that <span className="text-neon">never sleeps</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            {BUSINESS.name} comes to you anywhere in Las Vegas — your home, hotel, hospital or
            office — at any hour of the day or night.
          </p>
          <div className="mt-9">
            <CallButtons />
          </div>
        </div>
        <div className="marquee-dots" aria-hidden />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-4xl tracking-wide sm:text-5xl">
          How it <span className="text-neon-gold">works</span>
        </h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="font-display text-5xl text-neon">{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl tracking-wide sm:text-5xl">
              What we <span className="text-neon">notarize</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Bring a valid government-issued photo ID and your unsigned document. We handle the
              rest.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {documents.map((doc) => (
                <li key={doc} className="flex items-center gap-3">
                  <FileSignature className="size-5 shrink-0 text-gold" aria-hidden />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-start gap-3 text-sm text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-neon-blue" aria-hidden />A notary
              public is not an attorney and cannot give legal advice or prepare legal documents.
            </p>
          </div>
          <div>
            <h2 className="font-display text-4xl tracking-wide sm:text-5xl">
              Where we <span className="text-neon-gold">go</span>
            </h2>
            <ul className="mt-8 space-y-5">
              {places.map(({ icon: Icon, label, text }) => (
                <li key={label} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-primary/50 text-primary">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{label}</h3>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <h2 className="font-display text-4xl tracking-wide sm:text-5xl">
          Our <span className="text-neon">service area</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          We travel across the whole Las Vegas valley — Las Vegas, Henderson, North Las Vegas,
          Summerlin and beyond.
        </p>
        <div className="mt-8">
          <ServiceAreaMap />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
          <div>
            <h2 className="font-display text-4xl tracking-wide sm:text-5xl">
              Honest prices, <span className="text-neon">set by Nevada law</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our notary fees follow the schedule in Nevada Revised Statutes 240.100 — no surprises,
              no casino markups. Every fee, travel included, is always agreed with you beforehand.
            </p>
            <Link
              to="/pricing"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-gold hover:underline"
            >
              See the full price list <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="space-y-6">
            <PriceTable title="Notary fees" fees={NOTARY_FEES} />
            <PriceTable title="Travel fees" fees={TRAVEL_FEES} />
            <AgreedUpfrontNote />
          </div>
        </div>
      </section>

      <section id="request" className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <h2 className="font-display text-4xl tracking-wide sm:text-5xl">
              Request a <span className="text-neon-gold">notary</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Not in a rush? Send us the details and where you'd like to meet. For anything urgent,
              calling or texting {BUSINESS.phoneDisplay} is fastest.
            </p>
          </div>
          <RequestForm />
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="marquee-dots" aria-hidden />
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-5xl tracking-wide sm:text-7xl">
            Need a notary <span className="text-neon">right now?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            3 p.m. or 3 a.m., we pick up. Call or text and we'll be on our way.
          </p>
          <div className="mt-8 flex justify-center">
            <CallButtons />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-muted-foreground">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-gold hover:underline"
            >
              <Star className="size-4 shrink-0" aria-hidden /> Read or leave a review
            </Link>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="inline-flex items-center gap-2 break-all hover:text-foreground"
            >
              <Mail className="size-4 shrink-0" aria-hidden /> {BUSINESS.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 shrink-0" aria-hidden /> {BUSINESS.city}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
