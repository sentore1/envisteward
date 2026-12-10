import { PageShell } from "@/components/PageShell"

export const metadata = { title: "Terms of Service | envirestew", description: "Terms and conditions governing use of envirestew services and the envistewardship.com website." }

const sections = [
  { title: "1. Acceptance of Terms", body: "By accessing envistewardship.com or engaging envirestew for consulting, training, or research services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website or services." },
  { title: "2. Services", body: "envirestew provides environmental consulting (including EIAs and biodiversity surveys), training workshops, and research programmes. Specific terms for each engagement are set out in a separate service agreement or proposal signed by both parties." },
  { title: "3. Intellectual Property", body: "All reports, datasets, training materials, and publications produced by envirestew remain the intellectual property of Environmental Research Stewardship Ltd unless otherwise agreed in writing. Clients receive a licence to use deliverables for the purposes specified in their service agreement." },
  { title: "4. Confidentiality", body: "envirestew treats all client project information as confidential and will not disclose it to third parties without consent, except where required by law or where data is anonymised for research and publication purposes as agreed." },
  { title: "5. Payment", body: "Fees for services are set out in individual proposals and invoices. Payment terms are 30 days from invoice date unless otherwise agreed. Late payments may incur interest at the applicable statutory rate." },
  { title: "6. Limitation of Liability", body: "envirestew's liability for any claim arising from services is limited to the fees paid for the specific service giving rise to the claim. We are not liable for indirect, consequential, or incidental losses." },
  { title: "7. Governing Law", body: "These terms are governed by the laws of the Republic of Rwanda. Any disputes shall be subject to the exclusive jurisdiction of the courts of Rwanda." },
  { title: "8. Changes to Terms", body: "We may update these Terms of Service at any time. The current version is always available at envistewardship.com/terms. Continued use of our services after changes constitutes acceptance." },
  { title: "9. Contact", body: "For questions about these terms, contact methode.majyambere@gmail.com or call +250 784 520 149." },
]

export default function TermsPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Legal</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-4" style={{ fontFamily: "Figtree" }}>Terms of Service</h1>
          <p className="text-base text-[#666666]" style={{ fontFamily: "Figtree" }}>Last updated: June 2025</p>
        </div>
      </section>
      <section className="w-full px-8 py-24 bg-white">
        <div className="max-w-3xl mx-auto flex flex-col gap-10">
          {sections.map((s) => (
            <div key={s.title} className="flex flex-col gap-3">
              <h2 className="text-xl font-medium text-[#202020]" style={{ fontFamily: "Figtree" }}>{s.title}</h2>
              <p className="text-base text-[#666666] leading-7" style={{ fontFamily: "Figtree" }}>{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
