import { PageShell } from "@/components/PageShell"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata = { title: "Institutional Partnerships | envirestew", description: "Strategic partnerships with NGOs, universities, and government agencies." }

const partnerTypes = [
  { title: "Universities & Research Institutions", desc: "Joint research programmes, student field placements, and co-authored publications that strengthen academic-practitioner links." },
  { title: "Government Agencies", desc: "Technical advisory services, capacity building for environmental regulators, and data sharing agreements with national ministries." },
  { title: "NGOs & Conservation Organisations", desc: "Collaborative field surveys, shared monitoring infrastructure, and joint grant applications for conservation projects." },
  { title: "Development Banks & Donors", desc: "Environmental and social safeguard assessments, monitoring and evaluation frameworks, and compliance reporting for funded projects." },
]

const benefits = ["Access to envirestew field teams and equipment", "Co-authorship on peer-reviewed publications", "Discounted training workshop rates", "Data sharing and open-access datasets", "Linkage to BELT Trust conservation network", "Regional Science Media publication pathway"]

export default function PartnershipsPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-8">
            <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Services Partnerships</span>
            <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6" style={{ fontFamily: "Figtree" }}>
              Institutional<br />Partnerships
            </h1>
            <p className="text-lg leading-7 text-[#404040] max-w-[620px] mb-8" style={{ fontFamily: "Figtree" }}>
              envirestew builds long-term strategic partnerships with universities, government agencies, NGOs, and development banks to amplify environmental research, training, and conservation impact across the region.
            </p>
            <a href="/contact" className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
              Propose a Partnership
            </a>
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-16 text-center" style={{ fontFamily: "Figtree" }}>Partnership Models</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partnerTypes.map((p) => (
              <div key={p.title} className="bg-[#f5f5f5] rounded-[24px] p-10 flex flex-col gap-4">
                <h3 className="text-xl font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{p.title}</h3>
                <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>What Partners Receive</h2>
            <p className="text-lg text-[#666666] leading-7 mb-8" style={{ fontFamily: "Figtree" }}>All institutional partners gain access to envirestew's field expertise, data infrastructure, and the broader ecosystem of Regional Science Media and BELT Trust.</p>
            <div className="flex flex-col gap-3">
              {benefits.map((b) => (
                <div key={b} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#156d95] flex-shrink-0" />
                  <span className="text-base text-[#404040]" style={{ fontFamily: "Figtree" }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 bg-white border border-[#e5e5e5] rounded-[24px] p-10">
            <h3 className="text-xl font-medium text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Get in Touch</h3>
            <p className="text-base text-[#666666] mb-6" style={{ fontFamily: "Figtree" }}>Ready to explore a partnership? Contact our partnerships team to discuss how we can work together.</p>
            <div className="flex flex-col gap-3 text-base text-[#404040]" style={{ fontFamily: "Figtree" }}>
              <span>📧 methode.majyambere@gmail.com</span>
              <span>📞 +250 784 520 149</span>
              <span>🌐 envistewardship.com</span>
            </div>
            <a href="/contact" className="inline-flex items-center gap-2 mt-8 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">
              Send a Message <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
