import { PageShell } from "@/components/PageShell"

export const metadata = { title: "Privacy Policy | envirestew", description: "How Environmental Research Stewardship Ltd collects, uses, and protects your personal data." }

const sections = [
  { title: "1. Who We Are", body: "Environmental Research Stewardship Ltd (\"envirestew\", \"we\", \"us\") operates the website envistewardship.com. Our registered contact is methode.majyambere@gmail.com, +250 784 520 149, Kigali, Rwanda." },
  { title: "2. Information We Collect", body: "We collect information you provide directly such as your name, email address, organisation, and message when you submit our contact form or enquire about services. We may also collect basic analytics data (pages visited, browser type) to improve the website." },
  { title: "3. How We Use Your Information", body: "We use your information to respond to enquiries, provide consulting and training services, send relevant updates about envirestew programmes (with your consent), and improve our website and services. We do not sell or rent your personal data to third parties." },
  { title: "4. Data Sharing", body: "We may share your information with trusted service providers who assist us in operating our website and delivering services, subject to confidentiality agreements. We may also disclose information where required by law or regulatory authority." },
  { title: "5. Data Retention", body: "We retain personal data for as long as necessary to fulfil the purposes for which it was collected, or as required by applicable law. Contact form submissions are retained for up to 3 years unless you request earlier deletion." },
  { title: "6. Your Rights", body: "You have the right to access, correct, or delete your personal data held by envirestew. To exercise these rights, contact us at methode.majyambere@gmail.com. We will respond within 30 days." },
  { title: "7. Cookies", body: "Our website uses essential cookies to ensure basic functionality. We do not use advertising or tracking cookies. See our Cookie Policy for full details." },
  { title: "8. Changes to This Policy", body: "We may update this Privacy Policy from time to time. The current version will always be available at envistewardship.com/privacy. Continued use of our website after changes constitutes acceptance of the updated policy." },
  { title: "9. Contact", body: "For any privacy-related questions, contact us at methode.majyambere@gmail.com or call +250 784 520 149." },
]

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Legal</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-4" style={{ fontFamily: "Figtree" }}>Privacy Policy</h1>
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
