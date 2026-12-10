import { PageShell } from "@/components/PageShell"
import { ArrowRight } from "lucide-react"

export const metadata = { title: "Research Reports | envirestew", description: "Environmental research reports, technical assessments, and data publications from envirestew." }

const reports = [
  { year: "2024", title: "Freshwater Macroinvertebrate Diversity in the Nyabarongo River Basin", type: "Technical Report", desc: "Baseline assessment of macroinvertebrate communities across 24 sampling sites, establishing water quality indices for the catchment." },
  { year: "2024", title: "Urban Green Space Biodiversity Survey Kigali Metropolitan Area", type: "Survey Report", desc: "Species richness and abundance data for birds, butterflies, and vascular plants across 18 urban parks and green corridors." },
  { year: "2023", title: "Savanna Vegetation Monitoring Year 3 Progress Report", type: "Monitoring Report", desc: "Third-year results from the long-term savanna vegetation monitoring programme, documenting rainfall-driven community shifts." },
  { year: "2023", title: "Environmental Impact Assessment Nyagatare Irrigation Scheme", type: "EIA Report", desc: "Full EIA for a 4,200-hectare irrigation development, including biodiversity baseline, impact prediction, and mitigation plan." },
  { year: "2023", title: "Pollinator Diversity in Smallholder Agricultural Landscapes", type: "Research Report", desc: "Assessment of wild bee and butterfly diversity across 60 smallholder farms and its relationship to crop pollination services." },
  { year: "2022", title: "Forest Edge Effects on Mammal Communities Camera Trap Study", type: "Research Report", desc: "Analysis of 14,000 camera trap images from 40 sites examining how forest fragmentation affects mammal species composition." },
]

export default function ReportsPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Resources Research Reports</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6 max-w-2xl" style={{ fontFamily: "Figtree" }}>
            Research Reports &<br />Technical Publications
          </h1>
          <p className="text-lg leading-7 text-[#404040] max-w-[600px]" style={{ fontFamily: "Figtree" }}>
            Technical reports, EIA documents, and research publications produced by envirestew field teams. Peer-reviewed papers are published through Regional Science Media.
          </p>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4">
            {reports.map((r) => (
              <div key={r.title} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0 flex flex-col items-center justify-center bg-white border border-[#e5e5e5] rounded-2xl w-20 h-20">
                  <span className="text-lg font-medium text-[#156d95]" style={{ fontFamily: "Figtree" }}>{r.year}</span>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{r.title}</h3>
                    <span className="text-xs bg-white border border-[#e5e5e5] rounded-full px-3 py-1 text-[#666666]">{r.type}</span>
                  </div>
                  <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{r.desc}</p>
                </div>
                <a href="/contact" className="inline-flex items-center gap-2 text-[#156d95] text-sm font-medium whitespace-nowrap hover:underline flex-shrink-0" style={{ fontFamily: "Figtree" }}>
                  Request Report <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Peer-Reviewed Publications</h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto mb-8" style={{ fontFamily: "Figtree" }}>envirestew research that has undergone peer review is published through Regional Science Media, our open-access scientific publishing platform.</p>
          <a href="https://www.regsm.com" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
            Visit Regional Science Media <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </PageShell>
  )
}
