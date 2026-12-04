import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  FileCheck2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Tv,
  Wrench,
  Zap,
} from "lucide-react";
import { hasPhone, hasWhatsApp, isPathOffered, telHref, whatsappHref } from "@/config/business";
import { trustItems } from "@/config/claims";
import { site } from "@/config/site";
import { getBusiness } from "@/lib/business";
import { HOME_PROBLEM_PHOTOS } from "@/config/images";
import { tvServices } from "@/content/tv-services";
import { tvProblems } from "@/content/tv-problems";
import { getServiceAreas } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { IconTile, SectionHeading } from "@/components/blocks";
import { CtaGroup } from "@/components/CtaButtons";
import { HeroVisual } from "@/components/HeroVisual";
import { ServiceAreaList } from "@/components/ServiceAreaList";
import { TrackedLink } from "@/components/TrackedLink";
import { Photo } from "@/components/Photo";
import { BrandGrid, HowItWorksSteps, ReviewsBlock } from "@/components/sections";

export const revalidate = 3600;

export const generateMetadata = () =>
  buildMetadata({
    title: "TV Repair in Secunderabad - LED, Smart & OLED TVs",
    description:
      "TV repair in Secunderabad and surrounding areas for LED, LCD, Smart, OLED and QLED TVs. Call or WhatsApp Veenus Electronics to book a repair.",
    path: "/",
  });

/** All 7 TV repair service categories */
const SERVICES: { slug: string; name: string; line: string }[] = [
  { slug: "led-tv-repair", name: "LED TV Repair", line: "Backlight strips, power boards, and display troubleshooting for all LED sets." },
  { slug: "smart-tv-repair", name: "Smart TV Repair", line: "Boot loops, app crashes, Wi-Fi connectivity, and smart mainboard faults." },
  { slug: "4k-tv-repair", name: "4K TV Repair", line: "Ultra HD panels, 4K video processors, and HDR display circuit repair." },
  { slug: "oled-tv-repair", name: "OLED TV Repair", line: "Specialised board, power rail, and sub-pixel control for premium OLEDs." },
  { slug: "qled-tv-repair", name: "QLED TV Repair", line: "Quantum dot layers, full-array local dimming, and high-efficiency boards." },
  { slug: "android-tv-repair", name: "Android TV Repair", line: "Google TV / Android OS recovery, firmware flashing, and hardware fixes." },
  { slug: "lcd-tv-repair", name: "LCD TV Repair", line: "Inverter boards, CCFL backlight tubes, and legacy power supply repairs." },
];

/** Featured TV problems on homepage */
const PROBLEMS: { slug: string; name: string; line: string }[] = [
  { slug: "tv-not-turning-on", name: "TV Not Turning ON", line: "No power, no standby light, or clicking without starting." },
  { slug: "tv-black-screen", name: "Black Screen", line: "The screen stays completely dark, with or without sound." },
  { slug: "tv-sound-but-no-picture", name: "Sound But No Picture", line: "Audio plays clearly, but the screen remains dark." },
  { slug: "tv-screen-lines", name: "Display Lines", line: "Horizontal or vertical colored lines, bands, or split picture." },
  { slug: "tv-backlight-repair", name: "Backlight Problem", line: "A dim, dark or patchy picture visible with flashlight." },
  { slug: "tv-motherboard-repair", name: "Motherboard Problem", line: "Stuck on the brand logo, boot loops, or HDMI ports unresponsive." },
];

/** Why Choose Veenus Electronics core feature cards */
const WHY_CHOOSE_ITEMS = [
  {
    icon: Wrench,
    title: "Independent Multi-Brand Service",
    text: "Expert servicing for Sony, LG, Samsung, Xiaomi, OnePlus, Panasonic and all major TV brands without dealer markups.",
  },
  {
    icon: Cpu,
    title: "Component-Level Board Diagnostics",
    text: "We test and repair specific power, T-con, and backlight components rather than recommending unnecessary full-panel swaps.",
  },
  {
    icon: FileCheck2,
    title: "Estimate Approval Before Work",
    text: "We explain the fault and quote a clear estimate first. No hidden fees, and work begins only after your approval.",
  },
  {
    icon: Zap,
    title: "Protected Workshop Test Bench",
    text: "Regulated bench power supplies prevent electrical surges during testing, followed by rigorous post-repair soak testing.",
  },
];

export default async function HomePage() {
  const b = await getBusiness();
  const areas = await getServiceAreas();
  const trust = trustItems(b);
  const services = SERVICES.map((s) => ({ ...s, page: tvServices.find((t) => t.slug === s.slug) }))
    .filter((s) => s.page && isPathOffered(b, `/tv-repair/${s.slug}`));
  const problems = PROBLEMS.map((p) => ({ ...p, page: tvProblems.find((t) => t.slug === p.slug) })).filter((p) => p.page);

  return (
    <>
      {/* 2. HERO - the television is the main visual */}
      <section className="relative isolate overflow-hidden bg-brand-900 text-white">
        <div className="pointer-events-none absolute inset-0 -z-10 tech-grid [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden />
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[460px] w-[720px] rounded-full bg-brand-600/40 blur-3xl" aria-hidden />
        <div className="container grid gap-y-6 pb-12 pt-8 sm:gap-y-8 sm:pt-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_auto] lg:gap-x-12 lg:py-16 xl:gap-x-16 2xl:py-20">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[12px] font-semibold uppercase tracking-wider text-accent-300 backdrop-blur-sm mb-4">
              <Tv className="h-3.5 w-3.5 text-accent" aria-hidden />
              <span>Independent TV Repair Specialist</span>
            </div>
            <h1 className="text-[clamp(2.125rem,1rem+3.2vw,4rem)] font-display font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              Professional TV Repair <span className="block text-accent">in {site.primaryArea} &amp; Hyderabad</span>
            </h1>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <HeroVisual />
          </div>
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="max-w-[34rem] text-[16px] leading-relaxed text-brand-200 sm:text-[18px]">
              LED, LCD, Smart, Android, 4K, OLED and QLED television repair across {site.primaryArea} and surrounding areas. Tell us your TV brand and the fault for an upfront estimate.
            </p>
            <div className="mt-6 grid max-w-[34rem] grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3 sm:mt-8">
              {hasPhone(b) && (
                <TrackedLink
                  href={telHref(b)}
                  event="click_call"
                  eventParams={{ location: "hero" }}
                  className="btn-accent col-span-2 min-h-[56px] px-4 text-[17px] shadow-lg shadow-accent/25"
                >
                  <Phone className="h-5 w-5" aria-hidden />
                  <span>Call Now: {b.phoneDisplay}</span>
                </TrackedLink>
              )}
              <TrackedLink
                href="/book-repair"
                event="click_book_repair"
                eventParams={{ location: "hero" }}
                className="btn-ghost-light px-3 text-[14.5px]"
              >
                <CalendarCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>Book TV Repair</span>
              </TrackedLink>
              {hasWhatsApp(b) && (
                <TrackedLink
                  href={whatsappHref(b)}
                  event="click_whatsapp"
                  eventParams={{ location: "hero" }}
                  className="btn-whatsapp px-3 text-[14.5px]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  <span>WhatsApp</span>
                </TrackedLink>
              )}
            </div>

            {/* Micro trust strip inside hero */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-[12.5px] text-brand-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden />
                Component-Level Diagnosis
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden />
                Doorstep &amp; Workshop Service
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden />
                Transparent Written Estimates
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRUST HIGHLIGHTS */}
      {trust.length > 0 && (
        <section className="border-b border-brand-100 bg-white" aria-label="Our Service Standards">
          <div className="container py-8">
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {trust.map((t) => (
                <li key={t.title} className="flex gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-100">
                    <ShieldCheck className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display text-[15px] font-bold text-brand-900">{t.title}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-muted">{t.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 5. WHY CHOOSE VEENUS ELECTRONICS */}
      <section className="section bg-brand-50/60">
        <div className="container">
          <SectionHeading
            eyebrow="Our Commitment"
            title="Why Choose Veenus Electronics"
            intro="We provide honest, independent television repair focused on diagnosing the root cause. No exaggerated claims or hidden costs."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-800 ring-1 ring-brand-100">
                    <IconComp className="h-6 w-6 text-accent-600" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-[18px] font-bold text-brand-900">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TV REPAIR SERVICES (All 7 categories) */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Specialised Solutions"
            title="TV Repair Services"
            intro="Component-level diagnostics and repair across all modern television display technologies."
            action={{ label: "View all TV repair services", href: "/tv-repair" }}
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug} className={s.slug === "led-tv-repair" ? "sm:col-span-2 lg:col-span-1" : ""}>
                <Link
                  href={`/tv-repair/${s.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-brand-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover"
                >
                  <div>
                    <IconTile icon={s.page!.icon} />
                    <h3 className="mt-5 font-display text-[19px] font-bold text-brand-900 group-hover:text-accent-600 transition-colors">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{s.line}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-800 group-hover:text-accent-600">
                    <span>View service</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. TV BRANDS WE REPAIR (10 brands in client order) */}
      <section className="section bg-white border-t border-brand-100">
        <div className="container">
          <SectionHeading
            eyebrow="Multi-Brand Support"
            title="TV BRANDS (Independent Repair for All Listed Makes)"
            intro="Independent servicing for leading television brands. Our technicians carry diagnostic equipment suitable for all major circuit designs."
            action={{ label: "All TV brands", href: "/tv-brand-repair" }}
          />
          <BrandGrid />
        </div>
      </section>

      {/* 8. COMMON TV PROBLEMS */}
      <section className="section bg-brand-50/50">
        <div className="container">
          <SectionHeading
            eyebrow="Diagnostic Overview"
            title="Common TV Problems"
            intro="Identify the symptoms your television is showing. Select a problem to learn how we isolate and repair the underlying fault."
            action={{ label: "All 11 TV problems", href: "/tv-problems" }}
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/tv-problems/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-brand-900">
                    <Photo
                      name={HOME_PROBLEM_PHOTOS[`/tv-problems/${p.slug}`] ?? "boardRepair"}
                      width={440}
                      height={248}
                      sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                      className="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-[18px] font-bold text-brand-900 group-hover:text-accent-600 transition-colors">
                        {p.name}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{p.line}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-brand-50 pt-3 text-[13.5px] font-semibold text-brand-800 group-hover:text-accent-600">
                      <span>Explore diagnostic steps</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. HOW OUR REPAIR PROCESS WORKS */}
      <section className="section bg-white border-t border-brand-100">
        <div className="container">
          <SectionHeading
            eyebrow="Clear &amp; Transparent"
            title="How Our Repair Process Works"
            intro="From your first phone call or WhatsApp message to testing and handover, here is what you can expect."
            action={{ label: "Learn more about our process", href: "/how-it-works" }}
          />
          <HowItWorksSteps />
        </div>
      </section>

      {/* 10. SERVICE AREAS */}
      {areas.length > 0 && (
        <section className="section bg-brand-50/50">
          <div className="container">
            <SectionHeading
              eyebrow="Doorstep Coverage"
              title="Areas We Serve in Secunderabad"
              intro={`Prompt TV inspection and repair across ${site.primaryArea} and neighbouring localities. Visit timing is confirmed directly by technician.`}
              action={{ label: "View all service areas", href: "/service-areas" }}
            />
            <div className="rounded-3xl border border-brand-100 bg-white p-4 shadow-sm sm:p-8">
              <ServiceAreaList areas={areas} />
            </div>
          </div>
        </section>
      )}

      {/* 11. WORKSHOP AND COMPLETED WORK GALLERY */}
      <section className="section bg-white border-t border-brand-100">
        <div className="container">
          <SectionHeading
            eyebrow="Inside The Workshop"
            title="Workshop &amp; Repair Bench Gallery"
            intro="A look at our TV repair workspace, diagnostic multimeters, and component-level circuit board service."
          />
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Featured Workshop Panel Diagnosis */}
            <div className="overflow-hidden rounded-3xl border border-brand-100 bg-brand-900 text-white lg:col-span-7 flex flex-col justify-between shadow-card">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <Photo
                  name="technicianPanelRepair"
                  width={1024}
                  height={576}
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className="transition-transform duration-700 hover:scale-[1.02]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-brand-950/80 px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-accent-300 backdrop-blur-md border border-white/10">
                  Veenus Electronics Workshop
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-[20px] font-bold text-white sm:text-[22px]">
                  LED &amp; Smart TV Panel Diagnosis
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-brand-200">
                  Technician inspecting display lines, driver ICs, and backlights on the workshop workbench. Specialized testing instruments allow accurate isolation of screen and board faults.
                </p>
              </div>
            </div>

            {/* Side Diagnostic Work Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="flex flex-col sm:flex-row lg:flex-row items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50/60 p-4 transition-all hover:bg-white hover:shadow-sm">
                <div className="relative aspect-[4/3] w-full sm:w-40 lg:w-44 shrink-0 overflow-hidden rounded-xl bg-brand-800">
                  <Photo name="tvBoardDiagnostics" width={480} height={360} sizes="200px" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-accent-700">
                    Board Diagnostics
                  </span>
                  <h4 className="font-display text-[16px] font-bold text-brand-900">
                    Motherboard &amp; Power Supply Testing
                  </h4>
                  <p className="mt-1 text-[13px] leading-snug text-ink-muted">
                    Checking voltage rails, diode bridges, and processor boards with multimeters.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-row items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50/60 p-4 transition-all hover:bg-white hover:shadow-sm">
                <div className="relative aspect-[4/3] w-full sm:w-40 lg:w-44 shrink-0 overflow-hidden rounded-xl bg-brand-800">
                  <Photo name="circuitSolderingBench" width={480} height={360} sizes="200px" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-accent-700">
                    Component Rework
                  </span>
                  <h4 className="font-display text-[16px] font-bold text-brand-900">
                    Micro-Soldering &amp; Circuit Repair
                  </h4>
                  <p className="mt-1 text-[13px] leading-snug text-ink-muted">
                    Replacing surface-mount chips and damaged components to save original boards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CUSTOMER REVIEWS */}
      <section className="section bg-brand-50/50">
        <div className="container">
          <SectionHeading
            eyebrow="Customer Trust"
            title="Customer Reviews &amp; Feedback"
            intro="We only publish verified feedback from genuine customers who have used our repair service."
            action={{ label: "Reviews policy & info", href: "/customer-reviews" }}
          />
          <ReviewsBlock />
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <section className="section pt-0">
        <div className="container">
          <div className="relative isolate overflow-hidden rounded-[32px] bg-brand-900 px-6 py-14 text-center text-white sm:px-12 sm:py-20 shadow-float">
            <div className="pointer-events-none absolute inset-0 -z-10 tech-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" aria-hidden />
            <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" aria-hidden />

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-semibold text-accent-300 ring-1 ring-white/15">
              <Tv className="h-4 w-4 text-accent" aria-hidden />
              <span>Doorstep TV Inspection in Secunderabad</span>
            </div>

            <h2 className="mt-5 text-display-md text-white font-display font-extrabold sm:text-display-lg max-w-2xl mx-auto">
              Need Your Television Repaired Today?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-brand-200 sm:text-[18px]">
              Speak directly with a TV technician. Call or WhatsApp with your TV brand and symptoms for prompt advice and an upfront estimate.
            </p>

            <div className="mt-8 flex justify-center">
              <CtaGroup variant="onDark" order="call-first" bookLabel="Book TV Repair" />
            </div>

            {hasPhone(b) && (
              <p className="mt-6 text-[14px] text-brand-300">
                Direct phone consultation:{" "}
                <a
                  href={telHref(b)}
                  className="font-bold text-white underline decoration-accent underline-offset-4 hover:text-accent-300"
                >
                  {b.phoneDisplay}
                </a>
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
