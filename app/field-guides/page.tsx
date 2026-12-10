import { PageShell } from "@/components/PageShell"
import { ArrowRight } from "lucide-react"

export const metadata = { title: "Field Guides | envirestew", description: "Practical field guides for biodiversity surveys and environmental assessments." }

const guides = [
  { code: "FG-01", title: "Rapid Biodiversity Assessment Protocol", category: "Surveys", desc: "Step-by-step field protocol for conducting standardised rapid biodiversity assessments across savanna, forest, and wetland habitats." },
  { code: "FG-02", title: "Macroinvertebrate Sampling Guide", category: "Aquatic", desc: "Illustrated guide to kick-net sampling, sorting, and identification of freshwater macroinvertebrates for water quality assessment." },
  { code: "FG-03", title: "Vegetation Quadrat & Transect Methods", category: "Botany", desc: "Field procedures for establishing permanent plots, recording plant species, and estimating cover and density." },
  { code: "FG-04", title: "Camera Trap Deployment & Data Management", category: "Wildlife", desc: "Best practices for camera trap placement, maintenance, image sorting, and species identification in tropical ecosystems." },
  { code: "FG-05", title: "EIA Scoping Checklist", category: "EIA", desc: "A practical checklist for identifying key environmental receptors, stakeholders, and data gaps during the EIA scoping phase." },
  { code: "FG-06", title: "GPS & Mobile Data Collection in the Field", category: "Data", desc: "Guide to using GPS devices and KoboToolbox for accurate spatial data collection and quality assurance in remote field conditions." },
]

export default function FieldGuidesPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Resources Field Guides</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6 max-w-2xl" style={{ fontFamily: "Figtree" }}>
            Field Guides & Survey Protocols
          </h1>
          <p className="text-lg leading-7 text-[#404040] max-w-[600px]" style={{ fontFamily: "Figtree" }}>
            Practical, peer-reviewed field guides developed by envirestew scientists for use in biodiversity surveys, EIAs, and ecological monitoring programmes across Africa.
          </p>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((g) => (
              <div key={g.code} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#146e96] uppercase" style={{ fontFamily: "var(--font-geist-mono)" }}>{g.code}</span>
                  <span className="text-xs bg-white border border-[#e5e5e5] rounded-full px-3 py-1 text-[#666666]">{g.category}</span>
                </div>
                <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{g.title}</h3>
                <p className="text-base text-[#666666] leading-6 flex-1" style={{ fontFamily: "Figtree" }}>{g.desc}</p>
                <a href="/contact" className="inline-flex items-center gap-2 text-[#156d95] text-sm font-medium mt-2 hover:underline" style={{ fontFamily: "Figtree" }}>
                  Request Guide <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Need a Custom Protocol?</h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto mb-8" style={{ fontFamily: "Figtree" }}>Our scientists can develop bespoke field protocols tailored to your project's ecosystem, target species, and regulatory requirements.</p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
            Contact Us <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </PageShell>
  )
}
