import { PageShell } from "@/components/PageShell"
import { ArrowRight } from "lucide-react"

export const metadata = { title: "Research Programs | envirestew", description: "Primary environmental research generating data and publications for the envirestew ecosystem." }

const programs = [
  { title: "Freshwater Biodiversity Monitoring", status: "Active", desc: "Long-term monitoring of macroinvertebrate communities and water quality across major river catchments to establish baseline data for conservation planning." },
  { title: "Savanna Vegetation Dynamics", status: "Active", desc: "Multi-site vegetation monitoring tracking the effects of rainfall variability, fire, and land use change on savanna plant communities." },
  { title: "Urban Biodiversity Assessment", status: "Active", desc: "Systematic surveys of birds, insects, and plants in urban green spaces to inform city-level biodiversity strategies." },
  { title: "Wetland Carbon Stocks", status: "Upcoming", desc: "Quantifying above- and below-ground carbon in papyrus and reed wetlands to support blue carbon conservation finance." },
  { title: "Pollinator Diversity & Agriculture", status: "Active", desc: "Assessing wild bee and butterfly diversity in agricultural landscapes and its relationship to crop yield and ecosystem services." },
  { title: "Forest Edge Effects on Fauna", status: "Completed", desc: "Camera trap study examining how forest fragmentation affects mammal community composition and movement corridors." },
]

export default function ResearchPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-8">
            <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Services Research Programs</span>
            <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6" style={{ fontFamily: "Figtree" }}>
              Primary Research<br />Programs
            </h1>
            <p className="text-lg leading-7 text-[#404040] max-w-[620px] mb-8" style={{ fontFamily: "Figtree" }}>
              envirestew designs and executes original environmental research that generates the raw data and trained researchers powering Regional Science Media publications and BELT Trust conservation programmes.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a href="/contact" className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">Collaborate With Us</a>
              <a href="/reports" className="text-[#202020] border border-[#202020] px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">Research Reports</a>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-16 text-center" style={{ fontFamily: "Figtree" }}>Current & Recent Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((p) => (
              <div key={p.title} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col gap-3">
                <span className={`text-xs font-mono uppercase px-3 py-1 rounded-full w-fit ${p.status === "Active" ? "bg-green-100 text-green-700" : p.status === "Upcoming" ? "bg-blue-100 text-blue-700" : "bg-gray-200 text-gray-600"}`} style={{ fontFamily: "var(--font-geist-mono)" }}>{p.status}</span>
                <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{p.title}</h3>
                <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>From Field to Publication</h2>
            <p className="text-lg text-[#666666] leading-7 mb-6" style={{ fontFamily: "Figtree" }}>Research data collected by envirestew flows directly into peer-reviewed journals at Regional Science Media, while conservation findings inform BELT Trust's community programmes. This closed loop ensures every research investment has maximum impact.</p>
            <a href="https://www.regsm.com" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
              Regional Science Media <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-4">
            {[["Active Programs", "6"], ["Partner Institutions", "14"], ["Data Sets Published", "38"], ["Researchers Trained", "320+"]].map(([label, val]) => (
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
