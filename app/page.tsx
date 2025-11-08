import { Hero } from "@/components/sections/hero"
import { Problems } from "@/components/sections/problems"
import { WhatIs } from "@/components/sections/what-is"
import { Benefits } from "@/components/sections/benefits"
import { Modules } from "@/components/sections/modules"
import { Channels } from "@/components/sections/channels"
import { TeamWork } from "@/components/sections/team-work"
import { Automation } from "@/components/sections/automation"
import { Productivity } from "@/components/sections/productivity"
import { Intelligence } from "@/components/sections/intelligence"
import { Security } from "@/components/sections/security"
import { UseCaseAcademy } from "@/components/sections/use-case-academy"
import { UseCaseRestaurant } from "@/components/sections/use-case-restaurant"
import { Implementation } from "@/components/sections/implementation"
import { Pricing } from "@/components/sections/pricing"
import { ROI } from "@/components/sections/roi"
import { FAQ } from "@/components/sections/faq"
import { Demo } from "@/components/sections/demo"
import { Footer } from "@/components/sections/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { StickyMobileCTA } from "@/components/sticky-mobile-cta"
import { JsonLd } from "@/components/json-ld"

export default function Home() {
  return (
    <>
      <JsonLd />
      <main className="min-h-screen">
        <Hero />
        <Problems />
        <WhatIs />
        <Benefits />
        <Modules />
        <Channels />
        <TeamWork />
        <Automation />
        <Productivity />
        <Intelligence />
        <Security />
        <UseCaseAcademy />
        <UseCaseRestaurant />
        <Implementation />
        <Pricing />
        <ROI />
        <FAQ />
        <Demo />
        <Footer />
      </main>
      <WhatsAppButton />
      <StickyMobileCTA />
    </>
  )
}
