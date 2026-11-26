import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CalendarCheck, CheckCircle2, MessageCircle, Phone } from "lucide-react";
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
import { BrandGrid, HowItWorksSteps } from "@/components/sections";

export const revalidate = 3600;

export const generateMetadata = () =>
  buildMetadata({
    title: "TV Repair in Secunderabad - LED, Smart & OLED TVs",
    description:
      "TV repair in Secunderabad and surrounding areas for LED, LCD, Smart, OLED and QLED TVs. Call or WhatsApp Veenus Electronics to book a repair.",
    path: "/",
  });

/** Homepage copy is deliberately short and different from the service/problem pages. */
const SERVICES: { slug: string; name: string; line: string }[] = [
  { slug: "led-tv-repair", name: "LED TV", line: "Backlight, power and board faults." },
  { slug: "lcd-tv-repair", name: "LCD TV", line: "Older panels, inverters and power faults." },
  { slug: "smart-tv-repair", name: "Smart TV", line: "Boot loops, apps, Wi-Fi and display." },
  { slug: "oled-tv-repair", name: "OLED TV", line: "Careful repair of premium OLED sets." },
  { slug: "qled-tv-repair", name: "QLED TV", line: "Backlight, local dimming and boards." },
  { slug: "android-tv-repair", name: "Android TV", line: "Boot, storage, app and hardware faults." },
];

const PROBLEMS: { slug: string; name: string; line: string }[] = [
  { slug: "tv-not-turning-on", name: "TV Not Turning ON", line: "No power, no standby light, or it won't start." },
  { slug: "tv-black-screen", name: "Black Screen", line: "The screen stays dark, with or without sound." },
  { slug: "tv-sound-but-no-picture", name: "Sound But No Picture", line: "You can hear it, but nothing shows." },
  { slug: "tv-screen-lines", name: "Display Lines", line: "Lines, colour bands or a split picture." },
  { slug: "tv-backlight-repair", name: "Backlight Problem", line: "A dim, dark or patchy picture." },
  { slug: "tv-motherboard-repair", name: "Motherboard Problem", line: "Stuck on the logo, or inputs stop working." },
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
      {/* 1. HERO - the television is the main visual */}
      <section className="relative isolate overflow-hidden bg-brand-900 text-white">
        <div className="pointer-events-none absolute inset-0 -z-10 tech-grid [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden />
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[460px] w-[720px] rounded-full bg-brand-600/40 blur-3xl" aria-hidden />
        <div className="container grid gap-y-5 pb-10 pt-6 sm:gap-y-7 sm:pt-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:py-14 xl:gap-x-14 2xl:py-16">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="eyebrow-light mb-3">Independent TV repair specialist</p>
            <h1 className="text-[clamp(2.125rem,1rem+3.1vw,4rem)] leading-[1.08] tracking-[-0.03em] text-white">
              Professional TV Repair <span className="block text-accent">in {site.primaryArea}</span>
            </h1>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <HeroVisual />
          </div>
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="max-w-[34rem] text-[16px] leading-relaxed text-brand-200 sm:text-[18px]">
              LED, LCD, Smart, Android, OLED and QLED television repair for {site.primaryArea} and surrounding areas. Tell us your TV brand and the fault.
            </p>
            <div className="mt-5 grid max-w-[34rem] grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3 sm:mt-7">
              {hasPhone(b) && (
                <TrackedLink href={telHref(b)} event="click_call" eventParams={{ location: "hero" }} className="btn-accent col-span-2 min-h-[56px] px-3 text-[17px] max-[359px]:text-[15px]">
                  <Phone className="h-5 w-5" aria-hidden />
                  <span>Call Now: {b.phoneDisplay}</span>
                </TrackedLink>
              )}
              <TrackedLink href="/book-repair" event="click_book_repair" eventParams={{ location: "hero" }} className="btn-ghost-light px-3 max-[359px]:px-1.5 max-[359px]:text-[13.5px]">
                <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden />
                <span>Book TV Repair</span>
              </TrackedLink>
              {hasWhatsApp(b) && (
                <TrackedLink href={whatsappHref(b)} event="click_whatsapp" eventParams={{ location: "hero" }} className="btn-whatsapp px-3 max-[359px]:px-1.5 max-[359px]:text-[13.5px]" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  <span>WhatsApp</span>
                </TrackedLink>
              )}
            </div>
          </div>
        </div>
      </section>

      {trust.length > 0 && (
        <section className="border-b border-brand-100 bg-white" aria-label="How we work">
          <ul className="container grid gap-x-6 gap-y-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t) => (
              <li key={t.title} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden />
                <span>
                  <span className="block font-display text-[15px] font-bold text-brand-800">{t.title}</span>
                  <span className="block text-[13.5px] leading-snug text-ink-muted">{t.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 2. WHAT WE REPAIR */}
      <section className="section">
        <div className="container">
          <SectionHeading title="What We Repair" action={{ label: "All TV repair services", href: "/tv-repair" }} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/tv-repair/${s.slug}`}
                  className="group flex h-full items-start gap-5 rounded-2xl border border-brand-100 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card-hover sm:p-7"
                >
                  <IconTile icon={s.page!.icon} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[19px] font-bold text-brand-800">{s.name}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-ink-muted">{s.line}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-800 group-hover:text-accent-600">
                      Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. BRANDS */}
      <section className="section bg-white">
        <div className="container">
          <SectionHeading title="TV Brands We Repair" action={{ label: "All TV brands", href: "/tv-brand-repair" }} />
          <BrandGrid />
        </div>
      </section>

      {/* 4. COMMON TV PROBLEMS */}
      <section className="section">
        <div className="container">
          <SectionHeading title="Common TV Problems" action={{ label: "All TV problems", href: "/tv-problems" }} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((p) => (
              <li key={p.slug}>
                <Link href={`/tv-problems/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover">
                  <div className="relative aspect-[16/9] overflow-hidden bg-brand-800">
                    <Photo
                      name={HOME_PROBLEM_PHOTOS[`/tv-problems/${p.slug}`] ?? "boardRepair"}
                      width={440}
                      height={248}
                      sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                      className="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 p-5">
                    <span>
                      <span className="block font-display text-[17px] font-bold text-brand-800">{p.name}</span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed text-ink-muted">{p.line}</span>
                    </span>
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-brand-300 transition-all group-hover:translate-x-0.5 group-hover:text-accent-600" aria-hidden />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICE AREAS */}
      {areas.length > 0 && (
        <section className="section bg-white">
          <div className="container">
            <SectionHeading
              title="Areas We Serve"
              intro={`TV repair for ${site.primaryArea} and surrounding areas. Visit options and timing are confirmed when you contact us.`}
              action={{ label: "Service area details", href: "/service-areas" }}
            />
            <div className="rounded-3xl bg-page p-3 sm:p-6">
              <ServiceAreaList areas={areas} />
            </div>
          </div>
        </section>
      )}

      {/* 5. HOW IT WORKS */}
      <section className="section">
        <div className="container">
          <SectionHeading title="How It Works" />
          <HowItWorksSteps />
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="section pt-0">
        <div className="container">
          <div className="relative isolate overflow-hidden rounded-[28px] bg-brand-900 px-6 py-14 text-center text-white sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 -z-10 tech-grid" aria-hidden />
            <h2 className="text-display-md text-white">Need Your TV Repaired?</h2>
            <p className="mx-auto mt-4 max-w-md text-[17px] text-brand-200">
              Contact {b.name} to discuss your TV repair{hasPhone(b) ? <> &mdash; <a href={telHref(b)} className="whitespace-nowrap font-semibold text-white underline decoration-accent underline-offset-4">{b.phoneDisplay}</a></> : null}.
            </p>
            <div className="mt-8 flex justify-center">
              <CtaGroup variant="onDark" order="call-first" bookLabel="Book Repair" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
