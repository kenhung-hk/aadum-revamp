"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import { courses, siteConfig } from "@/data/site";

interface ContactFormProps {
  initialCourse?: string;
}

export function ContactForm({ initialCourse = "" }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [profession, setProfession] = useState("Physiotherapist");
  const [courseInterest, setCourseInterest] = useState(initialCourse);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const queryCourse = searchParams.get("course");
    if (queryCourse) {
      setCourseInterest(queryCourse);
    }
  }, [searchParams]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildWhatsAppLink = () => {
    const summary = [
      `Hello AADUM,`,
      `Name: ${firstName} ${lastName}`.trim(),
      `Role: ${profession}`,
      courseInterest ? `Course / Topic: ${courseInterest}` : "",
      email ? `Email: ${email}` : "",
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/85296395826?text=${encodeURIComponent(summary)}`;
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-sono-500/30 p-8 sm:p-10 shadow-sm space-y-6">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-semibold text-navy-900">
            Enquiry Prepared for AADUM
          </h3>
          <p className="text-sm text-muted leading-relaxed">
            Thank you, <strong className="text-navy-900">{firstName} {lastName}</strong>. For the fastest course registration confirmation and cohort seat reservation, send your prepared enquiry directly to our Hong Kong coordinator via WhatsApp or Instagram DM ({siteConfig.instagramHandle}).
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-hairline text-xs space-y-1.5 text-ink">
          <div>
            <span className="text-muted">Profession:</span> {profession}
          </div>
          {courseInterest && (
            <div>
              <span className="text-muted">Program of Interest:</span> {courseInterest}
            </div>
          )}
          <div>
            <span className="text-muted">Email:</span> {email}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send Immediately via WhatsApp ({siteConfig.phone})
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-4 py-3 rounded-xl border border-hairline text-sm font-medium text-navy-900 hover:bg-slate-50 cursor-pointer"
          >
            Edit Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-hairline p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-semibold text-navy-900">
          Course Registration &amp; Academic Enquiry
        </h2>
        <p className="text-sm text-muted">
          Reserve a seat in an upcoming cohort, request group hospital training, or invite AADUM faculty for a seminar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="first-name" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            id="first-name"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="e.g. Alex"
            className="w-full px-3.5 py-3 min-h-[44px] rounded-xl border border-hairline bg-slate-50/60 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="last-name" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            id="last-name"
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="e.g. Chan"
            className="w-full px-3.5 py-3 min-h-[44px] rounded-xl border border-hairline bg-slate-50/60 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="clinician@clinic.hk"
            className="w-full px-3.5 py-3 min-h-[44px] rounded-xl border border-hairline bg-slate-50/60 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
            WhatsApp / Phone
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+852 XXXX XXXX"
            className="w-full px-3.5 py-3 min-h-[44px] rounded-xl border border-hairline bg-slate-50/60 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="profession" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
            Clinical Discipline
          </label>
          <select
            id="profession"
            value={profession}
            onChange={(e) => setProfession(e.target.value)}
            className="w-full px-3.5 py-3 min-h-[44px] rounded-xl border border-hairline bg-slate-50/60 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink"
          >
            <option>Physiotherapist</option>
            <option>Medical Doctor / Physician</option>
            <option>Orthopaedic / Pain Specialist</option>
            <option>Sports Therapist / Athletic Trainer</option>
            <option>Academic / University Organizer</option>
            <option>Other Healthcare Professional</option>
          </select>
        </div>

        <div>
          <label htmlFor="course-interest" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
            Course or Topic of Interest
          </label>
          <select
            id="course-interest"
            value={courseInterest}
            onChange={(e) => setCourseInterest(e.target.value)}
            className="w-full px-3.5 py-3 min-h-[44px] rounded-xl border border-hairline bg-slate-50/60 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink"
          >
            <option value="">General Academy Enquiry</option>
            {courses.map((c) => (
              <option key={c.id} value={c.title}>
                {c.code} · {c.title}
              </option>
            ))}
            <option value="Institutional / Hospital Custom Workshop">
              Institutional / Hospital Custom Workshop
            </option>
            <option value="International Faculty Invitation">
              International Faculty / Speaker Invitation
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
          Comment or Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Let us know your preferred cohort dates, early-bird/group enquiry, or institutional training requirements..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-hairline bg-slate-50/60 focus:bg-white focus:border-sono-500 focus:outline-none text-sm text-ink resize-y"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-900 hover:bg-sono-600 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          Submit Enquiry
        </button>
        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-hairline hover:border-emerald-500/40 hover:bg-emerald-50 text-navy-900 text-sm font-medium transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600" />
          Direct WhatsApp
        </a>
      </div>
    </form>
  );
}
