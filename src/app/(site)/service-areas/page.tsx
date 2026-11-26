import Link from "next/link";
import { ArrowRight, Home, Truck, Wrench } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { getBusiness } from "@/lib/business";
import { CtaBanner, PageHero, SectionHeading } from "@/components/blocks";
import { ServiceAreasBlock } from "@/components/sections";

export const revalidate = 3600;

export const generateMetadata = () =>
  buildMetadata({
    title: "TV Repair Service Areas in Secunderabad",
    description: "TV repair in Secunderabad, Karkhana, Tirumalagiri, Alwal, Suchitra, Kompally, Bowenpally, ECIL, Sainikpuri and other nearby localities.",
    path: "/service-areas",
  });

const REPAIR_LINKS = [
  { label: "LED TV Repair", href: "/tv-repair/led-tv-repair" },
  { label: "Smart TV Repair", href: "/tv-repair/smart-tv-repair" },
  { label: "OLED TV Repair", href: "/tv-repair/oled-tv-repair" },
  { label: "All TV repair services", href: "/tv-repair" },
  { label: "TV brands we repair", href: "/tv-brand-repair" },
  { label: "Contact us", href: "/contact-us" },
];

export default async function ServiceAreasPage() {
  const b = await getBusiness();
  const modes = [
    b.homeVisit && { icon: Home, title: "Home visit", text: "Suitable for many software, Wi-Fi, remote and some board faults that can be handled where the TV is." },
    b.workshopRepair && { icon: Wrench, title: "Workshop repair", text: "Needed for repairs such as LED backlight replacement, which require a clean workshop environment." },
    b.pickupDelivery && { icon: Truck, title: "Pickup & delivery", text: "Where available, we can collect the TV and return it after the repair and testing." },
  ].filter(Boolean) as { icon: typeof Home; title: string; text: string }[];
  return (
    <>
      <PageHero
        title={`TV Repair Service Areas in ${site.primaryArea}`}
        eyebrow="Where we work"
        icon="home"
        intro="The localities we serve in and around Secunderabad. Visit options and timing are confirmed when you contact us."
        showCtas
        breadcrumbs={[{ name: "Service Areas", href: "/service-areas" }]}
      />
      <section className="section">
        <div className="container">
          <SectionHeading title="Localities we serve" intro="Not listed? Call or WhatsApp us with your locality and we will confirm." />
          <ServiceAreasBlock />
          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Related pages">
            {REPAIR_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-brand-200 bg-white px-4 text-[14.5px] font-medium text-brand-800 transition-colors hover:border-accent hover:text-accent-600"
                >
                  {l.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {modes.length > 0 && (
        <section className="section border-t border-brand-100 bg-white">
          <div className="container">
            <SectionHeading eyebrow="Service options" title="How we can repair your TV" intro="When we contact you, we suggest the best option for your TV's fault and your location." />
            <ul className="grid gap-5 md:grid-cols-3">
              {modes.map((m) => (
                <li key={m.title} className="card p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <m.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-[19px]">{m.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{m.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBanner title="Is your area covered?" text="Tell us your locality when you call or WhatsApp and we'll confirm." />
    </>
  );
}
