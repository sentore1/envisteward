import { PageShell } from "@/components/PageShell"
import { ArrowRight } from "lucide-react"

export const metadata = { title: "Training Materials | envirestew", description: "Downloadable training materials, datasets, and course resources from envirestew workshops." }

const materials = [
  { code: "M-01", title: "Introduction to QGIS Course Slides & Exercises", format: "PDF + Datasets", desc: "Complete slide deck and hands-on exercise files for the 3-day Introduction to GIS for Environmental Professionals workshop." },
  { code: "M-02", title: "Biodiversity Data Analysis in R Workshop Workbook", format: "PDF + R Scripts", desc: "Step-by-step workbook covering species diversity indices, ordination, and species distribution modelling with sample datasets." },
  { code: "M-03", title: "EIA Methods Participant Handbook", format: "PDF", desc: "Comprehensive handbook covering EIA scoping, impact matrices, mitigation planning, and report writing with worked examples." },
  { code: "M-04", title: "KoboToolbox Field Data Collection Quick Start Guide", format: "PDF", desc: "Illustrated quick-start guide for setting up mobile data collection forms, GPS tracking, and data export for field surveys." },
  { code: "M-05", title: "Scientific Writing for Environmental Researchers", format: "PDF + Templates", desc: "Manuscript templates, writing guides, and journal submission checklists for researchers publishing in Regional Science Media." },
  { code: "M-06", title: "Remote Sensing with Google Earth Engine Tutorial Series", format: "PDF + Code", desc: "Six-part tutorial series covering image import, NDVI analysis, land cover classification, and change detection in GEE." },
]

export default function MaterialsPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Resources Training Materials</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6 max-w-2xl" style={{ fontFamily: "Figtree" }}>
            Training Materials &<br />Course Resources
          </h1>
          <p className="text-lg leading-7 text-[#404040] max-w-[600px]" style={{ fontFamily: "Figtree" }}>
            Slide decks, workbooks, datasets, and scripts from envirestew training workshops available to participants and institutional partners.
          </p>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((m) => (
              <div key={m.code} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#146e96] uppercase" style={{ fontFamily: "var(--font-geist-mono)" }}>{m.code}</span>
                  <span className="text-xs bg-white border border-[#e5e5e5] rounded-full px-3 py-1 text-[#666666]">{m.format}</span>
                </div>
                <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{m.title}</h3>
                <p className="text-base text-[#666666] leading-6 flex-1" style={{ fontFamily: "Figtree" }}>{m.desc}</p>
                <a href="/contact" className="inline-flex items-center gap-2 text-[#156d95] text-sm font-medium mt-2 hover:underline" style={{ fontFamily: "Figtree" }}>
                  Request Access <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Attend a Workshop</h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto mb-8" style={{ fontFamily: "Figtree" }}>Materials are most effective when combined with hands-on instruction. View our upcoming training workshops and enrol your team.</p>
          <a href="/training" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
            View Training Courses <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </PageShell>
  )
}
