"use client"

import * as React from "react"
import { CheckIcon } from "@radix-ui/react-icons"
import { cn } from "@/lib/utils"

type ServiceLevel = "consulting" | "training" | "research"

interface ServiceFeature {
  name: string
  included: ServiceLevel | "all"
}

interface ServicePlan {
  name: string
  level: ServiceLevel
  description: string
  popular?: boolean
}

const features: ServiceFeature[] = [
  { name: "Biodiversity surveys & field assessments", included: "consulting" },
  { name: "Environmental Impact Assessments (EIA)", included: "consulting" },
  { name: "Regulatory compliance advisory", included: "consulting" },
  { name: "Institutional client onboarding", included: "consulting" },
  { name: "Data analysis & GIS training workshops", included: "training" },
  { name: "Researcher capacity building programs", included: "training" },
  { name: "University & NGO curriculum support", included: "training" },
  { name: "Certified trainer network access", included: "training" },
  { name: "Primary research data generation", included: "research" },
  { name: "Peer-reviewed publication pipeline", included: "research" },
  { name: "Conservation project design", included: "research" },
  { name: "BELT & RegSM ecosystem integration", included: "research" },
  { name: "Government agency partnerships", included: "all" },
  { name: "Community conservation engagement", included: "all" },
]

const plans: ServicePlan[] = [
  {
    name: "Consulting",
    level: "consulting",
    description: "EIAs, biodiversity surveys, and regulatory advisory for institutions.",
  },
  {
    name: "Training",
    level: "training",
    description: "Capacity building, data analysis, and GIS workshops for researchers.",
    popular: true,
  },
  {
    name: "Research",
    level: "research",
    description: "Primary data generation feeding RegSM and BELT ecosystems.",
  },
]

export function PricingSection() {
  const [selectedPlan, setSelectedPlan] = React.useState<ServiceLevel>("training")

  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-figtree text-[40px] font-normal leading-tight mb-4">Our Services</h2>
          <p className="font-figtree text-lg text-muted-foreground max-w-2xl mx-auto">
            envirestew delivers consulting, training, and research services to NGOs, universities, and government agencies
            across the region.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => (
            <button
              key={plan.name}
              type="button"
              onClick={() => setSelectedPlan(plan.level)}
              className={cn(
                "relative p-8 rounded-2xl text-left transition-all border-2",
                selectedPlan === plan.level
                  ? "border-[#156d95] bg-[#156d95]/5"
                  : "border-border hover:border-[#156d95]/50",
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#156d95] text-white px-4 py-1 rounded-full text-sm font-figtree">
                  Core Service
                </span>
              )}
              <div className="mb-6">
                <h3 className="font-figtree text-2xl font-medium mb-2">{plan.name}</h3>
                <p className="font-figtree text-base text-muted-foreground leading-snug">{plan.description}</p>
              </div>
              <div
                className={cn(
                  "w-full py-3 px-6 rounded-full font-figtree text-lg transition-all text-center",
                  selectedPlan === plan.level ? "bg-[#156d95] text-white" : "bg-secondary text-foreground",
                )}
              >
                {selectedPlan === plan.level ? "Selected" : "Learn More"}
              </div>
            </button>
          ))}
        </div>

        {/* Features Table */}
        <div className="border border-border rounded-2xl overflow-hidden bg-card">
          <div className="overflow-x-auto">
            <div className="min-w-[768px]">
              {/* Table Header */}
              <div className="flex items-center p-6 bg-secondary border-b border-border">
                <div className="flex-1">
                  <h3 className="font-figtree text-xl font-medium">Service Capabilities</h3>
                </div>
                <div className="flex items-center gap-8">
                  {plans.map((plan) => (
                    <div key={plan.level} className="w-24 text-center font-figtree text-lg font-medium">
                      {plan.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* Feature Rows */}
              {features.map((feature, index) => (
                <div
                  key={feature.name}
                  className={cn(
                    "flex items-center p-6 transition-colors",
                    index % 2 === 0 ? "bg-background" : "bg-secondary/30",
                    feature.included === selectedPlan && "bg-[#156d95]/5",
                  )}
                >
                  <div className="flex-1">
                    <span className="font-figtree text-lg">{feature.name}</span>
                  </div>
                  <div className="flex items-center gap-8">
                    {plans.map((plan) => {
                      const show =
                        feature.included === "all" ||
                        feature.included === plan.level ||
                        (feature.included === "research" && plan.level === "research") ||
                        (feature.included === "training" && (plan.level === "training" || plan.level === "research")) ||
                        (feature.included === "consulting" && plan.level === "consulting")
                      return (
                        <div key={plan.level} className="w-24 flex justify-center">
                          {show ? (
                            <div className="w-6 h-6 rounded-full bg-[#156d95] flex items-center justify-center">
                              <CheckIcon className="w-4 h-4 text-white" />
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <button className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full font-figtree text-lg hover:rounded-2xl transition-all">
            Get started with {plans.find((p) => p.level === selectedPlan)?.name}
          </button>
        </div>
      </div>
    </section>
  )
}
