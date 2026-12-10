import { PageShell } from "@/components/PageShell"
import { ArrowRight } from "lucide-react"

export const metadata = { title: "Careers | envirestew", description: "Join the envirestew team and help build the future of environmental research in Africa." }

const roles = [
  { title: "Field Ecologist", type: "Full-time", location: "Kigali, Rwanda", desc: "Conduct biodiversity surveys, collect field data, and contribute to EIA baseline studies across terrestrial and aquatic ecosystems." },
  { title: "GIS & Remote Sensing Analyst", type: "Full-time", location: "Kigali, Rwanda", desc: "Process satellite imagery, produce spatial analyses, and develop maps and datasets for consulting projects and research publications." },
  { title: "Training Facilitator Environmental Data", type: "Contract", location: "Regional / Remote", desc: "Deliver GIS, R, and field data collection workshops to university researchers, NGO staff, and government ecologists." },
  { title: "EIA Project Manager", type: "Full-time", location: "Kigali, Rwanda", desc: "Manage environmental impact assessment projects from scoping through regulatory submission, coordinating field teams and client relationships." },
  { title: "Research Associate", type: "Full-time / Internship", location: "Kigali, Rwanda", desc: "Support primary research programmes, assist with data analysis, and contribute to manuscripts submitted to Regional Science Media." },
]

export default function CareersPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-8">
            <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Ecosystem Careers</span>
            <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6" style={{ fontFamily: "Figtree" }}>
              Build Your Career<br />in Environmental Science
            </h1>
            <p className="text-lg leading-7 text-[#404040] max-w-[620px] mb-8" style={{ fontFamily: "Figtree" }}>
              At envirestew you will conduct real field research, train the next generation of scientists, and see your work published in peer-reviewed journals and translated into conservation action through BELT Trust.
            </p>
            <a href="/contact" className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
              Send Your CV
            </a>
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-16 text-center" style={{ fontFamily: "Figtree" }}>Open Roles</h2>
          <div className="flex flex-col gap-4">
            {roles.map((r) => (
              <div key={r.title} className="bg-[#f5f5f5] rounded-[24px] p-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{r.title}</h3>
                    <span className="text-xs bg-white border border-[#e5e5e5] rounded-full px-3 py-1 text-[#666666]">{r.type}</span>
                    <span className="text-xs bg-white border border-[#e5e5e5] rounded-full px-3 py-1 text-[#666666]">{r.location}</span>
                  </div>
                  <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{r.desc}</p>
                </div>
                <a href="/contact" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150 whitespace-nowrap flex-shrink-0">
                  Apply <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Don't See Your Role?</h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto mb-8" style={{ fontFamily: "Figtree" }}>We welcome speculative applications from environmental scientists, data analysts, and educators who share our mission.</p>
          <div className="flex flex-col gap-2 text-base text-[#404040] items-center mb-8" style={{ fontFamily: "Figtree" }}>
            <span>📧 methode.majyambere@gmail.com</span>
            <span>📞 +250 784 520 149</span>
          </div>
          <a href="/contact" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </PageShell>
  )
}
