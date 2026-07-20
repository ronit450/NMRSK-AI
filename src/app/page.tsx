import { Hero } from "@/components/sections/Hero";
import { Solutions } from "@/components/sections/Solutions";
import { Sentinel } from "@/components/sections/Sentinel";
import { SentinelCases } from "@/components/sections/SentinelCases";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { TechStack } from "@/components/sections/TechStack";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { TrustBar } from "@/components/sections/TrustBar";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyUs } from "@/components/sections/WhyUs";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Solutions />
      <CaseStudies />
      <Sentinel />
      <SentinelCases />
      <TechStack />
      <WhyUs />
      <Process />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
