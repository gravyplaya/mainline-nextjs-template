import React from "react";

import { Background } from "@/components/background";
import { Products } from "@/components/blocks/products";
import { ProductsTable } from "@/components/blocks/products-table";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Free products from Tavonni: PDialer for outbound calling, 1minyt for one-minute videos, and TavonnAI — private AI that runs on your own hardware.",
};

const Page = () => {
  return (
    <Background>
      <Products className="py-28 text-center lg:pt-44 lg:pb-32" />
      <ProductsTable />
    </Background>
  );
};

export default Page;
