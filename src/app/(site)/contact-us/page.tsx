import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { hasPhone, hasSecondaryPhone, hasWhatsApp, secondaryTelHref, telHref, whatsappHref, type Business } from "@/config/business";
import { getBusiness } from "@/lib/business";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks";
import { ContactCard } from "@/components/ContactCard";
import { SmsButton } from "@/components/CtaButtons";
import { ServiceAreasBlock } from "@/components/sections";
import { TrackedLink } from "@/components/TrackedLink";

export const revalidate = 3600;

export const generateMetadata = () =>
  buildMetadata({
    title: "Contact Us - Call or WhatsApp for TV Repair",
    description: "Contact Veenus Electronics for TV repair in Secunderabad. Call or WhatsApp us, send an email, or get directions to our workshop.",
    path: "/contact-us",
  });

/** The first-preference number with Call and WhatsApp, shown in the page header so it is visible straight away. */
function PrimaryContact({ b }: { b: Business }) {
  return (
    <div className="rounded-3xl bg-white p-5 text-ink shadow-float sm:p-8">
      <h2 className="text-[21px]">Talk to a technician</h2>
      {hasPhone(b) && (
        <>
          <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-600">Call this number first</p>
          <TrackedLink
            href={telHref(b)}
            event="click_call"
            eventParams={{ location: "contact_number" }}
            className="mt-1 inline-block whitespace-nowrap font-display text-[clamp(1.75rem,1.2rem+2.4vw,2.5rem)] font-extrabold leading-tight tracking-tight text-brand-800 hover:text-accent-600"
          >
            {b.phoneDisplay}
          </TrackedLink>
        </>
      )}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {hasPhone(b) && (
          <TrackedLink href={telHref(b)} event="click_call" eventParams={{ location: "contact_hero" }} className="btn-accent min-h-[52px] px-3">
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            <span>Call Now</span>
          </TrackedLink>
        )}
        {hasWhatsApp(b) && (
          <TrackedLink
            href={whatsappHref(b)}
            event="click_whatsapp"
            eventParams={{ location: "contact_hero" }}
            className="btn-whatsapp min-h-[52px] px-3"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
            <span>WhatsApp</span>
          </TrackedLink>
        )}
      </div>
      {hasSecondaryPhone(b) && (
        <p className="mt-4 text-[14px] text-ink-muted">
          Alternate number:{" "}
          <a href={secondaryTelHref(b)} className="inline-flex min-h-[32px] items-center whitespace-nowrap font-semibold text-brand-800 underline decoration-brand-200 underline-offset-4 hover:text-accent-600">
            {b.phoneSecondaryDisplay || b.phoneSecondary}
          </a>
        </p>
      )}
      <div className="mt-4 grid gap-3 border-t border-brand-100 pt-4 sm:grid-cols-2">
        <SmsButton className="w-full" label="Send SMS" />
        <Link href="/book-repair" className="btn-outline w-full">
          <CalendarCheck className="h-4 w-4 text-brand-600" aria-hidden /> Booking options
        </Link>
      </div>
    </div>
  );
}

export default async function ContactPage() {
  const b = await getBusiness();
  return (
    <>
      <PageHero
        title="Contact Us"
        eyebrow="TV repair enquiries"
        intro="Call or WhatsApp us with your TV brand, model and the problem you see."
        breadcrumbs={[{ name: "Contact Us", href: "/contact-us" }]}
        size="compact"
        aside={<PrimaryContact b={b} />}
      />
      <section className="section">
        <div className="container space-y-8">
          <ContactCard />
          <ServiceAreasBlock showHeading showWorkshop={false} />
        </div>
      </section>
    </>
  );
}
