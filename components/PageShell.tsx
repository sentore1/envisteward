"use client"
import type { ReactNode } from "react"
import { PortfolioNavbar } from "@/components/PortfolioNavbar"
import { Footer } from "@/components/Footer"

export const PageShell = ({ children }: { children: ReactNode }) => (
  <>
    <PortfolioNavbar />
    <main className="pt-20">{children}</main>
    <Footer />
  </>
)
