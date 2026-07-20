import { Hero } from "@/components/sections/Hero";
import { Solutions } from "@/components/sections/Solutions";
import { Sentinel } from "@/components/sections/Sentinel";
import { SentinelCases } from "@/components/sections/SentinelCases";
import { Industries } from "@/components/sections/Industries";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { TechStack } from "@/components/sections/TechStack";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { TrustBar } from "@/components/sections/TrustBar";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyUs } from "@/components/sections/WhyUs";
import { Blog } from "@/components/sections/Blog";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <Sentinel />
      <SentinelCases />
      <Industries />
      <CaseStudies />
      <TechStack />
      <About />
      <Process />
      <TrustBar />
      <Testimonials />
      <WhyUs />
      <Blog />
      <FAQ />
      <Contact />
    </>
  );
}
