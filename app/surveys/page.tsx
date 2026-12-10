import { PageShell } from "@/components/PageShell"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata = { title: "Biodiversity Surveys | envirestew", description: "Professional biodiversity surveys and ecological assessments across terrestrial and aquatic ecosystems." }

const methods = [
  { title: "Rapid Biodiversity Assessments", desc: "Time-efficient surveys using standardised protocols to document species richness across flora, fauna, and fungi." },
  { title: "Long-Term Ecological Monitoring", desc: "Repeat surveys at fixed plots to track population trends, habitat change, and conservation outcomes over time." },
  { title: "Aquatic & Wetland Surveys", desc: "Macroinvertebrate, fish, and riparian vegetation assessments for rivers, lakes, and wetland ecosystems." },
  { title: "Camera Trap & Remote Sensing", desc: "Non-invasive wildlife monitoring combined with satellite and drone imagery for landscape-scale analysis." },
  { title: "Vegetation Mapping & Phytosociology", desc: "Detailed plant community classification and mapping using GPS-referenced quadrat data and remote sensing." },
  { title: "Threatened Species Assessments", desc: "Targeted surveys for IUCN Red List and nationally threatened species to inform conservation planning." },
]

export default function SurveysPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-8 flex flex-col justify-center">
            <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6" style={{ fontFamily: "var(--font-geist-mono)" }}>Services Biodiversity Surveys</span>
            <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6" style={{ fontFamily: "Figtree" }}>
              Biodiversity Surveys &<br />Ecological Assessments
            </h1>
            <p className="text-lg leading-7 text-[#404040] max-w-[620px] mb-8" style={{ fontFamily: "Figtree" }}>
              From rapid baseline surveys to multi-year monitoring programmes, envirestew provides scientifically rigorous biodiversity data that underpins conservation planning, EIAs, and peer-reviewed research published through Regional Science Media.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a href="/contact" className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
                Commission a Survey
              </a>
              <a href="/reports" className="text-[#202020] border border-[#202020] px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
                View Research Reports
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4 text-center" style={{ fontFamily: "Figtree" }}>Survey Methods & Capabilities</h2>
          <p className="text-lg text-[#666666] text-center max-w-2xl mx-auto mb-16" style={{ fontFamily: "Figtree" }}>Our field teams are trained in internationally recognised survey protocols and operate across diverse African ecosystems.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methods.map((m) => (
              <div key={m.title} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col gap-3">
                <CheckCircle className="w-6 h-6 text-[#156d95]" />
                <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{m.title}</h3>
                <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Data That Feeds the Ecosystem</h2>
            <p className="text-lg text-[#666666] leading-7 mb-6" style={{ fontFamily: "Figtree" }}>Every survey envirestew conducts generates raw data and trained field researchers. That data flows directly into peer-reviewed publications at Regional Science Media and conservation programmes at BELT Trust.</p>
            <div className="flex gap-3 flex-wrap">
              <a href="https://www.regsm.com" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">Regional Science Media <ArrowRight className="w-4 h-4" /></a>
              <a href="https://www.beltrust.org" className="inline-flex items-center gap-2 text-[#202020] border border-[#202020] px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">BELT Trust <ArrowRight className="w-4 h-4" /></a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-4">
            {[["Species Recorded", "2,400+"], ["Survey Sites", "180+"], ["Years of Data", "10+"], ["Published Papers", "60+"]].map(([label, val]) => (
              <div key={label} className="bg-white border border-[#e5e5e5] rounded-2xl p-6 flex flex-col gap-1">
                <span className="text-3xl font-medium text-[#156d95]" style={{ fontFamily: "Figtree" }}>{val}</span>
                <span className="text-sm text-[#666666]" style={{ fontFamily: "Figtree" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
