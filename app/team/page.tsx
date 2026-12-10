import { PageShell } from "@/components/PageShell"
import { ArrowRight } from "lucide-react"

export const metadata = { title: "Our Team | envirestew", description: "Meet the environmental scientists, trainers, and researchers behind envirestew." }

const team = [
  { name: "Méthode Majyambere", role: "Founder & Executive Director", bio: "Environmental scientist with over a decade of experience in biodiversity surveys, EIA consulting, and researcher capacity building across East and Central Africa.", initials: "MM" },
  { name: "Field Research Team", role: "Ecologists & Survey Specialists", bio: "A multidisciplinary team of ecologists, botanists, ornithologists, and aquatic scientists conducting surveys across terrestrial and freshwater ecosystems.", initials: "FR" },
  { name: "Training & Capacity Unit", role: "Trainers & Curriculum Developers", bio: "Experienced environmental educators delivering GIS, data analysis, and scientific writing workshops to researchers, NGO staff, and government ecologists.", initials: "TC" },
  { name: "Data & Analytics Team", role: "GIS Analysts & Data Scientists", bio: "Specialists in spatial analysis, remote sensing, and biodiversity data management who transform field data into publication-ready datasets and maps.", initials: "DA" },
]

export default function TeamPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Ecosystem Our Team</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-6 max-w-2xl" style={{ fontFamily: "Figtree" }}>
            The People Behind envirestew
          </h1>
          <p className="text-lg leading-7 text-[#404040] max-w-[600px]" style={{ fontFamily: "Figtree" }}>
            Our team combines field ecology, data science, and environmental education to deliver rigorous consulting, training, and research services across the region.
          </p>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-[#f5f5f5] rounded-[24px] p-10 flex gap-6 items-start">
                <div className="w-16 h-16 rounded-full bg-[#156d95] flex items-center justify-center text-white text-xl font-medium flex-shrink-0" style={{ fontFamily: "Figtree" }}>
                  {member.initials}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{member.name}</h3>
                  <span className="text-sm text-[#156d95] font-medium" style={{ fontFamily: "Figtree" }}>{member.role}</span>
                  <p className="text-base text-[#666666] leading-6" style={{ fontFamily: "Figtree" }}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-8 py-24 bg-[#fafafa] border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[40px] font-normal leading-tight tracking-tight text-[#202020] mb-4" style={{ fontFamily: "Figtree" }}>Join the Team</h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto mb-8" style={{ fontFamily: "Figtree" }}>We are always looking for passionate environmental scientists, trainers, and data specialists to grow with us.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a href="/careers" className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">View Open Roles <ArrowRight className="w-4 h-4" /></a>
            <a href="/contact" className="text-[#202020] border border-[#202020] px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150">Get in Touch</a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
