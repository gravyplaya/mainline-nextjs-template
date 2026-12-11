import React from "react";

import { Background } from "@/components/background";
import Contact from "@/components/blocks/contact";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Tell us where you're stuck — workshops, strategy, custom builds, or TavonnAI. We'll help you get unstuck.",
};

const Page = () => {
  return (
    <Background>
      <Contact />
    </Background>
  );
};

export default Page;
