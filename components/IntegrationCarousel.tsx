"use client"

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"

const topRow = [
  "Biodiversity Surveys",
  "Environmental Impact Assessment",
  "GIS & Remote Sensing",
  "Freshwater Ecology",
  "Conservation Planning",
  "Vegetation Mapping",
  "Community Engagement",
  "Biodiversity Surveys",
  "Environmental Impact Assessment",
  "GIS & Remote Sensing",
  "Freshwater Ecology",
  "Conservation Planning",
  "Vegetation Mapping",
  "Community Engagement",
]

const bottomRow = [
  "Researcher Capacity Building",
  "Scientific Publishing",
  "Camera Trap Monitoring",
  "Species Distribution Modelling",
  "Wetland Assessment",
  "Data Analysis & R",
  "Institutional Partnerships",
  "Researcher Capacity Building",
  "Scientific Publishing",
  "Camera Trap Monitoring",
  "Species Distribution Modelling",
  "Wetland Assessment",
  "Data Analysis & R",
  "Institutional Partnerships",
]

const MarqueeRow = ({
  items,
  speed,
  reverse = false,
}: {
  items: string[]
  speed: number
  reverse?: boolean
}) => {
  const rowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let id: number
    let pos = reverse ? -0 : 0

    const animate = () => {
      if (rowRef.current) {
        pos += reverse ? speed : -speed
        const half = rowRef.current.scrollWidth / 2
        if (!reverse && Math.abs(pos) >= half) pos = 0
        if (reverse && pos >= 0) pos = -half
        rowRef.current.style.transform = `translateX(${pos}px)`
      }
      id = requestAnimationFrame(animate)
    }

    id = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(id)
  }, [speed, reverse])

  return (
    <div className="overflow-hidden w-full">
      <div
        ref={rowRef}
        className="flex gap-3 whitespace-nowrap"
        style={{ willChange: "transform" }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center px-5 py-2.5 rounded-full border border-[#e5e5e5] bg-white text-[#404040] text-sm font-medium flex-shrink-0"
            style={{ fontFamily: "Figtree" }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

// @component: IntegrationCarousel
export const IntegrationCarousel = () => {
  return (
    <div className="w-full py-24 bg-white overflow-hidden">
      <div className="max-w-[680px] mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2
            className="text-[40px] leading-tight font-normal text-[#222222] tracking-tight mb-4"
            style={{ fontFamily: "var(--font-figtree), Figtree", fontWeight: "400" }}
          >
            What we do.
          </h2>
          <p
            className="text-lg leading-7 text-[#666666] max-w-[560px]"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            From field surveys to peer-reviewed publications, envirestew covers the full spectrum of environmental research, training, and conservation.
          </p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            className="mt-6"
          >
            <a
              href="/eia"
              className="inline-block px-5 py-2.5 rounded-full bg-white text-[#222222] text-[15px] font-medium leading-6 text-center whitespace-nowrap transition-all duration-75 ease-out cursor-pointer hover:shadow-lg"
              style={{
                boxShadow:
                  "0 -1px 0 0 rgb(181,181,181) inset, -1px 0 0 0 rgb(227,227,227) inset, 1px 0 0 0 rgb(227,227,227) inset, 0 1px 0 0 rgb(227,227,227) inset",
                backgroundImage: "linear-gradient(rgba(255,255,255,0.06) 80%, rgba(255,255,255,0.12))",
              }}
            >
              Explore Our Services
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="flex flex-col gap-4">
        <MarqueeRow items={topRow} speed={0.45} />
        <MarqueeRow items={bottomRow} speed={0.6} reverse />
      </div>
    </div>
  )
}
