import { PageShell } from "@/components/PageShell"
import { ArrowRight } from "lucide-react"

export default function NotFound() {
  return (
    <PageShell>
      <section className="w-full min-h-[70vh] flex items-center justify-center px-8 py-24 bg-white">
        <div className="max-w-xl text-center flex flex-col items-center gap-6">
          <span
            className="text-[120px] leading-none font-medium text-[#e5e5e5] select-none"
            style={{ fontFamily: "Figtree" }}
          >
            404
          </span>
          <h1
            className="text-[40px] leading-tight font-normal tracking-tight text-[#202020] -mt-4"
            style={{ fontFamily: "Figtree" }}
          >
            Page not found
          </h1>
          <p className="text-lg text-[#666666] leading-7" style={{ fontFamily: "Figtree" }}>
            The page you are looking for does not exist or has been moved. Head back to the homepage or explore our services.
          </p>
          <div className="flex gap-3 flex-wrap justify-center mt-2">
            <a
              href="/"
              className="inline-flex items-center gap-2 bg-[#156d95] text-white px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150"
            >
              Back to Home <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/contact"
              className="text-[#202020] border border-[#202020] px-[18px] py-[15px] rounded-full text-base leading-4 hover:rounded-2xl transition-all duration-150"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
