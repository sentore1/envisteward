import { PageShell } from "@/components/PageShell"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata = { title: "EIA Consulting | envirestew", description: "Environmental Impact Assessment consulting services for projects across Africa." }

const steps = [
  { step: "01", title: "Scoping & Baseline Study", desc: "We define the project boundary, identify key environmental receptors, and collect baseline ecological and socio-economic data." },
  { step: "02", title: "Impact Prediction & Analysis", desc: "Our specialists model potential impacts on biodiversity, water, air quality, and communities using internationally recognised methodologies." },
  { step: "03", title: "Mitigation Planning", desc: "We develop practical, cost-effective mitigation measures and an Environmental Management Plan (EMP) tailored to your project." },
  { step: "04", title: "Regulatory Submission", desc: "We prepare and submit the full EIA report to the relevant national or regional authority and manage the review process on your behalf." },
]

const clients = ["Government Ministries", "Mining & Extractives", "Infrastructure Developers", "Energy & Utilities", "NGOs & Development Banks", "Agricultural Enterprises"]

export default function EIAPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-7 flex flex-col justify-center">
            <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6" style={{ fontFamily: "var(--font-geist-mono)" }}>Services EIA Consulting</span>
            <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6" style={{ fontFamily: "Figtree" }}>
              Environmental Impact<br />Assessment Consulting
            </h1>
            <p className="text-lg leading-7 text-[#404040] max-w-[560px] mb-8" style={{ fontFamily: "Figtree" }}>
              envirestew delivers rigorous, regulator-ready EIAs for infrastructure, energy, mining, and agricultural projects. We combine field expertise with data-driven analysis to protect ecosystems and keep your project on schedule.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a href="/contact" className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
                Request a Consultation
              </a>
              <a href="/research" className="text-[#202020] border border-[#202020] px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
                View Research Programs
              </a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 bg-white rounded-[40px] p-10 flex flex-col gap-4">
            <h3 className="text-xl font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>What we assess</h3>
            {["Terrestrial & aquatic biodiversity", "Water resources & hydrology", "Air quality & noise", "Socio-economic & community impacts", "Cultural heritage & land use", "Climate change & carbon footprint"].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#156d95] flex-shrink-0" />
                <span className="text-base text-[#404040]" style={{ fontFamily: "Figtree" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-16 text-center" style={{ fontFamily: "Figtree" }}>Our EIA Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.step} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col gap-4">
                <span className="text-4xl font-medium text-[#156d95]" style={{ fontFamily: "Figtree" }}>{s.step}</span>
                <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{s.title}</h3>
                <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Who We Work With</h2>
          <p className="text-lg text-[#666666] mb-12 max-w-xl mx-auto" style={{ fontFamily: "Figtree" }}>We serve a broad range of institutional and private sector clients across the region.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {clients.map((c) => (
              <div key={c} className="bg-white border border-[#e5e5e5] rounded-2xl px-6 py-5 text-base font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{c}</div>
            ))}
          </div>
          <a href="/contact" className="inline-flex items-center gap-2 mt-12 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
            Start your EIA <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </PageShell>
  )
}
