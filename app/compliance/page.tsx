import { PageShell } from "@/components/PageShell"
import { CheckCircle } from "lucide-react"

export const metadata = { title: "Compliance | envirestew", description: "envirestew's regulatory compliance framework for environmental consulting and research." }

const frameworks = [
  { title: "Rwanda Environment Management Authority (REMA)", desc: "All EIAs and environmental assessments are conducted in accordance with REMA guidelines and submitted through the official regulatory process." },
  { title: "IUCN Guidelines for Biodiversity Surveys", desc: "Field surveys follow IUCN best practice guidelines for species assessment, data collection, and reporting to ensure international comparability." },
  { title: "National Research Permit Requirements", desc: "All research activities involving wildlife, plants, or protected areas are conducted under valid national research permits issued by the relevant authority." },
  { title: "Data Protection Rwanda Law No. 058/2021", desc: "Personal data collected through our website and services is handled in compliance with Rwanda's Law on Personal Data Protection and Privacy." },
  { title: "Free, Prior and Informed Consent (FPIC)", desc: "Community-based research and conservation projects follow FPIC principles, ensuring local communities are informed and consent before activities begin." },
  { title: "Open Access & Research Ethics", desc: "Research published through Regional Science Media adheres to COPE (Committee on Publication Ethics) guidelines and open-access data sharing standards." },
]

export default function CompliancePage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Legal</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6 max-w-2xl" style={{ fontFamily: "Figtree" }}>Compliance</h1>
          <p className="text-lg leading-7 text-[#404040] max-w-[600px]" style={{ fontFamily: "Figtree" }}>
            envirestew operates within a robust compliance framework covering environmental regulation, research ethics, data protection, and community engagement standards.
          </p>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-16 text-center" style={{ fontFamily: "Figtree" }}>Regulatory Frameworks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {frameworks.map((f) => (
              <div key={f.title} className="bg-[#f5f5f5] rounded-[24px] p-8 flex gap-4 items-start">
                <CheckCircle className="w-6 h-6 text-[#156d95] flex-shrink-0 mt-1" />
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{f.title}</h3>
                  <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020]" style={{ fontFamily: "Figtree" }}>Compliance Enquiries</h2>
          <p className="text-base text-[#666666] leading-7" style={{ fontFamily: "Figtree" }}>For compliance-related questions, permit documentation requests, or regulatory correspondence, please contact us directly.</p>
          <div className="flex flex-col gap-2 text-base text-[#404040]" style={{ fontFamily: "Figtree" }}>
            <span>📧 methode.majyambere@gmail.com</span>
            <span>📞 +250 784 520 149</span>
            <span>🌐 envistewardship.com</span>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
