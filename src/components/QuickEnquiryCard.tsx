"use client";

import { useState, type FormEvent } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Tv,
  User,
  Wrench,
} from "lucide-react";
import { STATIC_SERVICE_AREAS } from "@/config/service-areas";
import { BRANDS } from "@/lib/constants";

const TV_TYPES = [
  "LED TV",
  "Smart TV",
  "Android TV",
  "4K TV",
  "OLED TV",
  "QLED TV",
  "LCD TV",
  "Other",
] as const;

const COMMON_PROBLEMS = [
  "Not Turning ON (No Power / Standby Blinking)",
  "Black Screen (Screen Dark / No Display)",
  "Sound But No Picture",
  "Display Lines / Color Distortion",
  "Backlight Problem (Dim or Patchy Screen)",
  "Motherboard / Stuck on Logo",
  "Power Supply / Clicking Noise",
  "WiFi / Apps / Smart TV Software Issue",
  "HDMI / Set Top Box Port Issue",
  "Physical Screen Damage / Inspection",
  "Other Problem",
] as const;

const VISIT_TIMES = [
  "Morning (9:00 AM - 12:00 PM)",
  "Afternoon (12:00 PM - 4:00 PM)",
  "Evening (4:00 PM - 8:00 PM)",
  "Immediate / Earliest Available",
] as const;

// Verified WhatsApp destination for Veenus Electronics
const WHATSAPP_NUMBER = "916300473113";

type FormState = {
  name: string;
  phone: string;
  area: string;
  brand: string;
  tvType: string;
  problem: string;
  preferredTime: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

export function QuickEnquiryCard({ className = "" }: { className?: string }) {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    phone: "",
    area: "",
    brand: "",
    tvType: "LED TV",
    problem: "",
    preferredTime: "Morning (9:00 AM - 12:00 PM)",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Please enter your name (at least 2 letters).";
    }

    const cleanedPhone = formData.phone.replace(/\D/g, "");
    const normalizedPhone =
      cleanedPhone.length === 12 && cleanedPhone.startsWith("91")
        ? cleanedPhone.slice(2)
        : cleanedPhone;

    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      newErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }

    if (!formData.area) {
      newErrors.area = "Please select your locality in Secunderabad / Hyderabad.";
    }

    if (!formData.brand) {
      newErrors.brand = "Please select your TV brand.";
    }

    if (!formData.problem) {
      newErrors.problem = "Please select the TV problem.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanedPhone = formData.phone.replace(/\D/g, "");
    const normalizedPhone =
      cleanedPhone.length === 12 && cleanedPhone.startsWith("91")
        ? cleanedPhone.slice(2)
        : cleanedPhone;

    const message = [
      "*New TV Repair Enquiry - Veenus Electronics*",
      "",
      `👤 *Customer Name:* ${formData.name.trim()}`,
      `📱 *Mobile Number:* ${normalizedPhone}`,
      `📍 *Area / Locality:* ${formData.area}`,
      `📺 *TV Brand:* ${formData.brand}`,
      `⚙️ *TV Type:* ${formData.tvType}`,
      `⚠️ *Fault / Symptom:* ${formData.problem}`,
      `⏰ *Preferred Visit Time:* ${formData.preferredTime}`,
      "",
      "Please confirm technician availability and diagnostic estimate.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    setIsSubmitted(true);

    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setWhatsappUrl("");
    setErrors({});
  };

  return (
    <div
      id="quick-repair-enquiry"
      className={`relative overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-float transition-all ${className}`}
    >
      {/* Top accent gradient bar */}
      <div className="h-2 w-full bg-gradient-to-r from-accent via-accent-500 to-brand-600" aria-hidden />

      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-accent-700">
              <CalendarCheck className="h-3.5 w-3.5" aria-hidden />
              <span>Fast Doorstep Consultation</span>
            </div>
            <h2 className="mt-2 font-display text-[22px] font-bold text-brand-900 sm:text-[26px]">
              Quick TV Repair Enquiry
            </h2>
            <p className="mt-1 text-[14.5px] text-ink-muted">
              Select your TV brand and fault. Connects directly with a technician via WhatsApp.
            </p>
          </div>
          <div className="hidden sm:flex flex-col items-end text-right">
            <span className="text-[12px] font-semibold text-ink-muted">Need urgent help?</span>
            <a
              href="tel:+916300473113"
              className="mt-0.5 inline-flex items-center gap-1.5 font-display text-[15px] font-bold text-brand-800 hover:text-accent-600"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden />
              <span>+91 63004 73113</span>
            </a>
          </div>
        </div>

        {isSubmitted ? (
          <div className="mt-8 rounded-2xl border border-whatsapp/30 bg-whatsapp/5 p-6 sm:p-8 text-center animate-fade-down">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-whatsapp text-white shadow-lg shadow-whatsapp/20">
              <MessageCircle className="h-7 w-7" aria-hidden />
            </div>
            <h3 className="mt-4 font-display text-[20px] font-bold text-brand-900 sm:text-[22px]">
              Opening WhatsApp with your details
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-[15px] leading-relaxed text-slate-700">
              Your TV repair enquiry details have been prepared. Please click{" "}
              <strong className="font-semibold text-brand-950">Send</strong> in WhatsApp to deliver
              your request directly to the Veenus Electronics technician.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3.5 py-1.5 text-[13px] font-medium text-amber-800 border border-amber-200/60">
              <HelpCircle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden />
              <span>Note: The appointment is confirmed only after our technician replies.</span>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full sm:w-auto px-6 py-3 text-[15px]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                <span>Open WhatsApp Now</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="btn-outline w-full sm:w-auto px-6 py-3 text-[14.5px]"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {/* 1. Customer Name */}
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-[13px] font-semibold text-brand-900"
                >
                  Your Full Name <span className="text-accent">*</span>
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-brand-400">
                    <User className="h-4 w-4" aria-hidden />
                  </span>
                  <input
                    type="text"
                    id="enquiry-name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rajesh Kumar"
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    className={`block w-full rounded-xl border bg-brand-50/50 py-2.5 pl-10 pr-3.5 text-[14.5px] text-brand-950 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "border-brand-200 focus:border-brand-600 focus:ring-brand-100"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-[12px] font-medium text-red-600">{errors.name}</p>
                )}
              </div>

              {/* 2. Mobile Number */}
              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-[13px] font-semibold text-brand-900"
                >
                  Mobile Number <span className="text-accent">*</span>
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-brand-400">
                    <Phone className="h-4 w-4" aria-hidden />
                  </span>
                  <input
                    type="tel"
                    id="enquiry-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone)}
                    className={`block w-full rounded-xl border bg-brand-50/50 py-2.5 pl-10 pr-3.5 text-[14.5px] text-brand-950 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "border-brand-200 focus:border-brand-600 focus:ring-brand-100"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-[12px] font-medium text-red-600">{errors.phone}</p>
                )}
              </div>

              {/* 3. Area / Locality */}
              <div>
                <label
                  htmlFor="enquiry-area"
                  className="block text-[13px] font-semibold text-brand-900"
                >
                  Area / Locality <span className="text-accent">*</span>
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-brand-400">
                    <MapPin className="h-4 w-4" aria-hidden />
                  </span>
                  <select
                    id="enquiry-area"
                    name="area"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    aria-required="true"
                    aria-invalid={Boolean(errors.area)}
                    className={`block w-full appearance-none rounded-xl border bg-brand-50/50 py-2.5 pl-10 pr-9 text-[14.5px] text-brand-950 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.area
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "border-brand-200 focus:border-brand-600 focus:ring-brand-100"
                    }`}
                  >
                    <option value="">Select your area...</option>
                    {STATIC_SERVICE_AREAS.map((a) => (
                      <option key={a.id} value={a.area_name}>
                        {a.area_name}
                      </option>
                    ))}
                    <option value="Other Nearby Area">Other Nearby Area (Hyderabad/Secunderabad)</option>
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-brand-400">
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                {errors.area && (
                  <p className="mt-1 text-[12px] font-medium text-red-600">{errors.area}</p>
                )}
              </div>

              {/* 4. TV Brand */}
              <div>
                <label
                  htmlFor="enquiry-brand"
                  className="block text-[13px] font-semibold text-brand-900"
                >
                  TV Brand <span className="text-accent">*</span>
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-brand-400">
                    <Tv className="h-4 w-4" aria-hidden />
                  </span>
                  <select
                    id="enquiry-brand"
                    name="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    aria-required="true"
                    aria-invalid={Boolean(errors.brand)}
                    className={`block w-full appearance-none rounded-xl border bg-brand-50/50 py-2.5 pl-10 pr-9 text-[14.5px] text-brand-950 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.brand
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "border-brand-200 focus:border-brand-600 focus:ring-brand-100"
                    }`}
                  >
                    <option value="">Select TV brand...</option>
                    {BRANDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-brand-400">
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                {errors.brand && (
                  <p className="mt-1 text-[12px] font-medium text-red-600">{errors.brand}</p>
                )}
              </div>

              {/* 5. TV Type */}
              <div>
                <label
                  htmlFor="enquiry-type"
                  className="block text-[13px] font-semibold text-brand-900"
                >
                  TV Display Type
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-brand-400">
                    <Tv className="h-4 w-4" aria-hidden />
                  </span>
                  <select
                    id="enquiry-type"
                    name="tvType"
                    value={formData.tvType}
                    onChange={(e) => setFormData({ ...formData, tvType: e.target.value })}
                    className="block w-full appearance-none rounded-xl border border-brand-200 bg-brand-50/50 py-2.5 pl-10 pr-9 text-[14.5px] text-brand-950 transition-colors focus:bg-white focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  >
                    {TV_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-brand-400">
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </div>

              {/* 6. Problem */}
              <div>
                <label
                  htmlFor="enquiry-problem"
                  className="block text-[13px] font-semibold text-brand-900"
                >
                  TV Fault / Problem <span className="text-accent">*</span>
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-brand-400">
                    <Wrench className="h-4 w-4" aria-hidden />
                  </span>
                  <select
                    id="enquiry-problem"
                    name="problem"
                    value={formData.problem}
                    onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                    aria-required="true"
                    aria-invalid={Boolean(errors.problem)}
                    className={`block w-full appearance-none rounded-xl border bg-brand-50/50 py-2.5 pl-10 pr-9 text-[14.5px] text-brand-950 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.problem
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "border-brand-200 focus:border-brand-600 focus:ring-brand-100"
                    }`}
                  >
                    <option value="">Select problem...</option>
                    {COMMON_PROBLEMS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-brand-400">
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                {errors.problem && (
                  <p className="mt-1 text-[12px] font-medium text-red-600">{errors.problem}</p>
                )}
              </div>

              {/* 7. Preferred Visit Time (Full width or 3rd col span) */}
              <div className="sm:col-span-2 lg:col-span-3">
                <label
                  htmlFor="enquiry-time"
                  className="block text-[13px] font-semibold text-brand-900"
                >
                  Preferred Visit / Callback Time
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-brand-400">
                    <Clock className="h-4 w-4" aria-hidden />
                  </span>
                  <select
                    id="enquiry-time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="block w-full appearance-none rounded-xl border border-brand-200 bg-brand-50/50 py-2.5 pl-10 pr-9 text-[14.5px] text-brand-950 transition-colors focus:bg-white focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  >
                    {VISIT_TIMES.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-brand-400">
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </div>
            </div>

            {/* Submit Bar */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-brand-100">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden />
                  No online payment needed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden />
                  Estimate before any repair
                </span>
              </div>

              <button
                type="submit"
                className="btn-accent w-full sm:w-auto px-8 py-3.5 text-[16px] shadow-lg shadow-accent/20"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                <span>Submit Enquiry via WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
