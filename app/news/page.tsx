import { PageShell } from "@/components/PageShell"
import { ArrowRight } from "lucide-react"

export const metadata = { title: "News & Updates | envirestew", description: "Latest news, project updates, and announcements from envirestew." }

const news = [
  { date: "June 2025", tag: "Partnership", title: "envirestew Signs MOU with National University of Rwanda", desc: "A new memorandum of understanding establishes a joint research and training programme, placing NUR students in envirestew field teams and co-authoring publications through Regional Science Media." },
  { date: "May 2025", tag: "Training", title: "GIS & Remote Sensing Workshop Completed 28 Participants", desc: "The latest cohort of environmental professionals completed the 4-day Remote Sensing & Land Cover Analysis workshop, with participants from five government ministries and three NGOs." },
  { date: "April 2025", tag: "Research", title: "Freshwater Biodiversity Baseline Published in RegSM Journal", desc: "Results from the Nyabarongo River Basin macroinvertebrate survey have been accepted for publication in the Regional Science Media Environmental Monitoring Journal." },
  { date: "March 2025", tag: "EIA", title: "envirestew Completes EIA for 4,200-Hectare Irrigation Scheme", desc: "The full environmental impact assessment for the Nyagatare Irrigation Scheme has been submitted to the Rwanda Environment Management Authority for review." },
  { date: "February 2025", tag: "Conservation", title: "BELT Trust Launches Community Conservation Programme Using envirestew Data", desc: "Biodiversity and Environment Leadership Trust has launched a new community conservation initiative in the Eastern Province, built on three years of envirestew biodiversity survey data." },
  { date: "January 2025", tag: "Announcement", title: "envirestew Launches envistewardship.com", desc: "Environmental Research Stewardship Ltd officially launches its new website, consolidating consulting, training, and research services under one platform." },
]

const tagColors: Record<string, string> = {
  Partnership: "bg-blue-100 text-blue-700",
  Training: "bg-green-100 text-green-700",
  Research: "bg-purple-100 text-purple-700",
  EIA: "bg-orange-100 text-orange-700",
  Conservation: "bg-teal-100 text-teal-700",
  Announcement: "bg-gray-100 text-gray-700",
}

export default function NewsPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Resources News</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6 max-w-2xl" style={{ fontFamily: "Figtree" }}>
            News & Updates
          </h1>
          <p className="text-lg leading-7 text-[#404040] max-w-[600px]" style={{ fontFamily: "Figtree" }}>
            Latest project updates, partnership announcements, training completions, and research milestones from envirestew and the broader ecosystem.
          </p>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          {news.map((n) => (
            <div key={n.title} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`text-xs font-mono uppercase px-3 py-1 rounded-full ${tagColors[n.tag] || "bg-gray-100 text-gray-700"}`} style={{ fontFamily: "var(--font-geist-mono)" }}>{n.tag}</span>
                <span className="text-sm text-[#666666]" style={{ fontFamily: "Figtree" }}>{n.date}</span>
              </div>
              <h3 className="text-xl font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{n.title}</h3>
              <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{n.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Stay Updated</h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto mb-8" style={{ fontFamily: "Figtree" }}>Get in touch to receive updates on envirestew projects, training workshops, and research publications.</p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
            Contact Us <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </PageShell>
  )
}
