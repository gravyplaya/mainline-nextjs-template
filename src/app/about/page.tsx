import { Background } from "@/components/background";
import About from "@/components/blocks/about";
import { AboutHero } from "@/components/blocks/about-hero";
import { DashedLine } from "@/components/dashed-line";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 2015, Tavonni is 100% founder and team-owned, profitable, and focused on one thing: making AI work for people.",
};

export default function AboutPage() {
  return (
    <Background>
      <div className="py-28 lg:py-32 lg:pt-44">
        <AboutHero />

        <About />
        <div className="pt-28 lg:pt-32">
          <DashedLine className="container max-w-5xl scale-x-115" />
          {/*<Investors />*/}
        </div>
      </div>
    </Background>
  );
}
