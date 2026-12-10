import { PageShell } from "@/components/PageShell"

export const metadata = { title: "Cookie Policy | envirestew", description: "How envirestew uses cookies on envistewardship.com." }

const sections = [
  { title: "1. What Are Cookies?", body: "Cookies are small text files stored on your device when you visit a website. They help the website remember your preferences and understand how you use it." },
  { title: "2. Cookies We Use", body: "envirestew uses only essential cookies necessary for the website to function correctly. These include session cookies that keep you logged in during a visit and preference cookies that remember your settings. We do not use advertising, tracking, or third-party analytics cookies." },
  { title: "3. Essential Cookies", body: "Essential cookies cannot be disabled as they are required for the website to work. They do not collect personal information and are deleted when you close your browser (session cookies) or after a set period (persistent cookies)." },
  { title: "4. Third-Party Cookies", body: "We do not currently use third-party cookies. If this changes, we will update this policy and seek your consent where required." },
  { title: "5. Managing Cookies", body: "You can control and delete cookies through your browser settings. Disabling essential cookies may affect the functionality of envistewardship.com. For instructions, visit your browser's help section." },
  { title: "6. Changes to This Policy", body: "We may update this Cookie Policy from time to time. The current version is always available at envistewardship.com/cookies." },
  { title: "7. Contact", body: "For questions about our use of cookies, contact methode.majyambere@gmail.com or call +250 784 520 149." },
]

export default function CookiesPage() {
  return (
    <PageShell>
      <section className="w-full px-8 py-24 bg-[#e9e9e9]">
        <div className="max-w-7xl mx-auto">
          <span className="text-sm uppercase tracking-tight font-mono text-[#146e96] mb-6 block" style={{ fontFamily: "var(--font-geist-mono)" }}>Legal</span>
          <h1 className="text-[52px] leading-[56px] tracking-tight text-[#202020] font-medium mb-4" style={{ fontFamily: "Figtree" }}>Cookie Policy</h1>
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
