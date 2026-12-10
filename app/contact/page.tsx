"use client"
import { PageShell } from "@/components/PageShell"
import { useState } from "react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", organisation: "", subject: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Resources Contact</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6 max-w-2xl" style={{ fontFamily: "Figtree" }}>
            Get in Touch
          </h1>
          <p className="text-lg leading-7 text-[#404040] max-w-[600px]" style={{ fontFamily: "Figtree" }}>
            Whether you need an EIA, want to enrol in a training workshop, explore a research partnership, or simply have a question we would love to hear from you.
          </p>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
            <div>
              <h2 className="text-2xl font-medium text-[#202020] mb-6" style={{ fontFamily: "Figtree" }}>Contact Details</h2>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-[#999999] font-mono" style={{ fontFamily: "var(--font-geist-mono)" }}>Email</span>
                  <a href="mailto:methode.majyambere@gmail.com" className="text-base text-[#156d95] hover:underline" style={{ fontFamily: "Figtree" }}>methode.majyambere@gmail.com</a>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-[#999999] font-mono" style={{ fontFamily: "var(--font-geist-mono)" }}>Phone</span>
                  <a href="tel:+250784520149" className="text-base text-[#156d95] hover:underline" style={{ fontFamily: "Figtree" }}>+250 784 520 149</a>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-[#999999] font-mono" style={{ fontFamily: "var(--font-geist-mono)" }}>Website</span>
                  <span className="text-base text-[#404040]" style={{ fontFamily: "Figtree" }}>envistewardship.com</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-[#999999] font-mono" style={{ fontFamily: "var(--font-geist-mono)" }}>Location</span>
                  <span className="text-base text-[#404040]" style={{ fontFamily: "Figtree" }}>Kigali, Rwanda</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#e5e5e5] pt-8">
              <h3 className="text-lg font-medium text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Ecosystem</h3>
              <div className="flex flex-col gap-3">
                <a href="https://www.regsm.com" className="text-base text-[#156d95] hover:underline" style={{ fontFamily: "Figtree" }}>Regional Science Media →</a>
                <a href="https://www.beltrust.org" className="text-base text-[#156d95] hover:underline" style={{ fontFamily: "Figtree" }}>BELT Trust →</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-span-12 lg:col-span-8">
            {submitted ? (
              <div className="bg-[#f5f5f5] rounded-[24px] p-12 flex flex-col items-center justify-center text-center gap-4 min-h-[400px]">
                <div className="w-16 h-16 rounded-full bg-[#156d95] flex items-center justify-center text-white text-2xl">✓</div>
                <h3 className="text-2xl font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>Message Sent</h3>
                <p className="text-base text-[#666666] max-w-sm" style={{ fontFamily: "Figtree" }}>Thank you for reaching out. We will get back to you at {form.email} within 2 business days.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-[#404040]" style={{ fontFamily: "Figtree" }}>Full Name *</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="border border-[#e5e5e5] rounded-xl px-4 py-3 text-base text-[#202020] outline-none focus:border-[#156d95] transition-colors" style={{ fontFamily: "Figtree" }} placeholder="Your full name" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-[#404040]" style={{ fontFamily: "Figtree" }}>Email Address *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="border border-[#e5e5e5] rounded-xl px-4 py-3 text-base text-[#202020] outline-none focus:border-[#156d95] transition-colors" style={{ fontFamily: "Figtree" }} placeholder="your@email.com" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-[#404040]" style={{ fontFamily: "Figtree" }}>Organisation</label>
                  <input value={form.organisation} onChange={e => setForm({ ...form, organisation: e.target.value })} className="border border-[#e5e5e5] rounded-xl px-4 py-3 text-base text-[#202020] outline-none focus:border-[#156d95] transition-colors" style={{ fontFamily: "Figtree" }} placeholder="Your organisation or institution" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-[#404040]" style={{ fontFamily: "Figtree" }}>Subject *</label>
                  <select required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="border border-[#e5e5e5] rounded-xl px-4 py-3 text-base text-[#202020] outline-none focus:border-[#156d95] transition-colors bg-white" style={{ fontFamily: "Figtree" }}>
                    <option value="">Select a subject</option>
                    <option>EIA Consulting Enquiry</option>
                    <option>Biodiversity Survey Request</option>
                    <option>Training Workshop Enrolment</option>
                    <option>Research Partnership</option>
                    <option>Institutional Partnership</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-[#404040]" style={{ fontFamily: "Figtree" }}>Message *</label>
                  <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="border border-[#e5e5e5] rounded-xl px-4 py-3 text-base text-[#202020] outline-none focus:border-[#156d95] transition-colors resize-none" style={{ fontFamily: "Figtree" }} placeholder="Tell us about your project or enquiry..." />
                </div>
                <button type="submit" className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150 w-fit">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
