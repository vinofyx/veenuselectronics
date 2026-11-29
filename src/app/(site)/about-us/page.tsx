import { CheckCircle2 } from "lucide-react";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getBusiness } from "@/lib/business";
import { CtaBanner, PageHero } from "@/components/blocks";
import { Photo } from "@/components/Photo";

export const generateMetadata = () =>
  buildMetadata({
    title: "About Us - TV Repair Specialists",
    description: "About Veenus Electronics - an independent TV repair specialist for LED, LCD, Smart, OLED and QLED televisions in Secunderabad.",
    path: "/about-us",
  });

const APPROACH = [
  { title: "Diagnose first", text: "We find the actual fault before talking about a repair." },
  { title: "Estimate before work", text: "Nothing is repaired without your approval." },
  { title: "Honest advice", text: "If a repair isn't worth it, we will tell you." },
];

export default async function AboutPage() {
  const b = await getBusiness();
  return (
    <>
      <PageHero title={`About ${b.name}`} eyebrow="Who we are" breadcrumbs={[{ name: "About Us", href: "/about-us" }]} size="compact" />

      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-display-md">TV repair is what we do</h2>
            <div className="mt-6 space-y-4 text-[17px] leading-[1.75] text-slate-700">
              <p>
                {b.name} is an independent repair service that focuses exclusively on televisions &mdash; LED, LCD, Smart, OLED and QLED TVs from the brands found in Indian homes, in {site.primaryArea} and surrounding areas.
              </p>
              {b.yearsExperience && <p>Our team has {b.yearsExperience}+ years of hands-on experience repairing televisions.</p>}
            </div>
            <ul className="mt-8 space-y-4">
              {APPROACH.map((a) => (
                <li key={a.title} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden />
                  <span>
                    <span className="block font-semibold text-brand-800">{a.title}</span>
                    <span className="block text-[15px] text-ink-muted">{a.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[13.5px] text-ink-muted">We are not an authorised service centre of any TV manufacturer.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-brand-800 shadow-card">
              <Photo name="workshopTv" width={640} height={400} priority sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-brand-800 shadow-sm">
                <Photo name="technicianPanelRepair" width={320} height={200} sizes="(min-width:1024px) 22vw, 50vw" />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-brand-800 shadow-sm">
                <Photo name="tvBoardDiagnostics" width={320} height={200} sizes="(min-width:1024px) 22vw, 50vw" />
              </div>
            </div>
            <p className="mt-1 text-center text-[13px] text-ink-muted">
              Veenus TV workshop facility &mdash; panel testing, component diagnostics, and bench repairs
            </p>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
