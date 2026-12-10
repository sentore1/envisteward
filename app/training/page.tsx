import { PageShell } from "@/components/PageShell"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata = { title: "Data & GIS Training | envirestew", description: "Capacity building workshops in environmental data analysis and GIS for researchers and institutions." }

const courses = [
  { code: "T-01", title: "Introduction to GIS for Environmental Professionals", duration: "3 days", level: "Beginner", desc: "Hands-on QGIS training covering spatial data management, map production, and basic spatial analysis for field ecologists." },
  { code: "T-02", title: "Remote Sensing & Land Cover Analysis", duration: "4 days", level: "Intermediate", desc: "Satellite image processing, NDVI analysis, and land use change detection using Google Earth Engine and QGIS." },
  { code: "T-03", title: "Biodiversity Data Analysis with R", duration: "5 days", level: "Intermediate", desc: "Species distribution modelling, diversity indices, and multivariate community analysis using R and vegan." },
  { code: "T-04", title: "Environmental Impact Assessment Methods", duration: "3 days", level: "All levels", desc: "Practical EIA methodology, scoping, impact matrices, and report writing aligned with regional regulatory requirements." },
  { code: "T-05", title: "Field Data Collection & Management", duration: "2 days", level: "Beginner", desc: "Mobile data collection with KoboToolbox, GPS field protocols, and data quality assurance for ecological surveys." },
  { code: "T-06", title: "Scientific Writing & Publication", duration: "3 days", level: "Advanced", desc: "Manuscript preparation, peer-review process, and open-access publishing pathways for environmental researchers." },
]

export default function TrainingPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-8">
            <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Services Training</span>
            <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6" style={{ fontFamily: "Figtree" }}>
              Data & GIS Training<br />Workshops
            </h1>
            <p className="text-lg leading-7 text-[#404040] max-w-[620px] mb-8" style={{ fontFamily: "Figtree" }}>
              envirestew builds the next generation of environmental researchers through practical, skills-based training in GIS, remote sensing, biodiversity data analysis, and scientific writing. Participants become the authors and reviewers who power Regional Science Media.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a href="/contact" className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">Enrol Your Team</a>
              <a href="/materials" className="text-[#202020] border border-[#202020] px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">Training Materials</a>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4 text-center" style={{ fontFamily: "Figtree" }}>Course Catalogue</h2>
          <p className="text-lg text-[#666666] text-center max-w-2xl mx-auto mb-16" style={{ fontFamily: "Figtree" }}>All courses are available as in-person workshops, institutional on-site delivery, or blended formats.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div key={c.code} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#146e96] uppercase" style={{ fontFamily: "var(--font-geist-mono)" }}>{c.code}</span>
                  <span className="text-xs bg-white border border-[#e5e5e5] rounded-full px-3 py-1 text-[#666666]">{c.level}</span>
                </div>
                <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{c.title}</h3>
                <p className="text-base text-[#666666] leading-6 flex-1" style={{ fontFamily: "Figtree" }}>{c.desc}</p>
                <span className="text-sm text-[#156d95] font-medium" style={{ fontFamily: "Figtree" }}>Duration: {c.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Who Should Attend?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {["University Researchers", "NGO Field Staff", "Government Ecologists", "Consulting Professionals"].map((a) => (
              <div key={a} className="bg-white border border-[#e5e5e5] rounded-2xl p-6 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#156d95] flex-shrink-0" />
                <span className="text-base text-[#202020]" style={{ fontFamily: "Figtree" }}>{a}</span>
              </div>
            ))}
          </div>
          <a href="/contact" className="inline-flex items-center gap-2 mt-12 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
            Register Interest <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </PageShell>
  )
}
