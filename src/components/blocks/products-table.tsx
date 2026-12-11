"use client";

import { useState } from "react";

import Link from "next/link";

import { Check, ChevronsUpDown, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type FeatureValue = true | false | null | string;

interface FeatureSection {
  category: string;
  features: {
    name: string;
    pdialer: FeatureValue;
    oneminyt: FeatureValue;
    tavonnai: FeatureValue;
  }[];
}

const products = [
  {
    name: "PDialer",
    button: {
      text: "Get started",
      href: "/contact",
    },
  },
  {
    name: "1minyt",
    button: {
      text: "Get started",
      href: "/contact",
    },
  },
  {
    name: "TavonnAI",
    button: {
      text: "Learn more",
      href: "/#resource-allocation",
    },
  },
];

const comparisonFeatures: FeatureSection[] = [
  {
    category: "Overview",
    features: [
      {
        name: "Price",
        pdialer: "Free",
        oneminyt: "Free",
        tavonnai: "Free",
      },
      {
        name: "Best for",
        pdialer: "Outbound calling teams",
        oneminyt: "One-minute video creation",
        tavonnai: "Private, offline AI",
      },
      {
        name: "Where it runs",
        pdialer: "In the browser",
        oneminyt: "In the browser",
        tavonnai: "On your own hardware",
      },
    ],
  },
  {
    category: "Features",
    features: [
      {
        name: "Free to use",
        pdialer: true,
        oneminyt: true,
        tavonnai: true,
      },
      {
        name: "No subscriptions or usage fees",
        pdialer: true,
        oneminyt: true,
        tavonnai: true,
      },
      {
        name: "Works fully offline",
        pdialer: null,
        oneminyt: null,
        tavonnai: true,
      },
      {
        name: "Your data stays with you",
        pdialer: null,
        oneminyt: null,
        tavonnai: true,
      },
      {
        name: "Custom builds available",
        pdialer: null,
        oneminyt: null,
        tavonnai: true,
      },
    ],
  },
  {
    category: "Support",
    features: [
      {
        name: "Backed by Tavonni support",
        pdialer: true,
        oneminyt: true,
        tavonnai: true,
      },
      {
        name: "Guided setup",
        pdialer: null,
        oneminyt: null,
        tavonnai: true,
      },
    ],
  },
];

const renderFeatureValue = (value: FeatureValue) => {
  if (value === true) {
    return <Check className="size-5" />;
  }
  if (value === false) {
    return <X className="size-5" />;
  }
  if (value === null) {
    return null;
  }
  // String value
  return (
    <div className="flex items-center gap-2">
      <Check className="size-4" />
      <span className="text-muted-foreground">{value}</span>
    </div>
  );
};

export const ProductsTable = () => {
  const [selectedProduct, setSelectedProduct] = useState(2); // Default to TavonnAI

  return (
    <section className="pb-28 lg:py-32">
      <div className="container">
        <ProductHeaders
          selectedProduct={selectedProduct}
          onProductChange={setSelectedProduct}
        />
        <FeatureSections selectedProduct={selectedProduct} />
      </div>
    </section>
  );
};

const ProductHeaders = ({
  selectedProduct,
  onProductChange,
}: {
  selectedProduct: number;
  onProductChange: (index: number) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="">
      {/* Mobile View */}
      <div className="md:hidden">
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="">
          <div className="flex items-center justify-between border-b py-4">
            <CollapsibleTrigger className="flex items-center gap-2">
              <h3 className="text-2xl font-semibold">
                {products[selectedProduct].name}
              </h3>
              <ChevronsUpDown
                className={`size-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </CollapsibleTrigger>
            <Button variant="outline" className="w-fit" asChild>
              <Link href={products[selectedProduct].button.href}>
                {products[selectedProduct].button.text}
              </Link>
            </Button>
          </div>
          <CollapsibleContent className="flex flex-col space-y-2 p-2">
            {products.map(
              (product, index) =>
                index !== selectedProduct && (
                  <Button
                    size="lg"
                    variant="secondary"
                    key={index}
                    onClick={() => {
                      onProductChange(index);
                      setIsOpen(false);
                    }}
                  >
                    {product.name}
                  </Button>
                ),
            )}
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Desktop View */}
      <div className="grid grid-cols-4 gap-4 max-md:hidden">
        <div className="col-span-1 max-md:hidden"></div>

        {products.map((product, index) => (
          <div key={index} className="">
            <h3 className="mb-3 text-2xl font-semibold">{product.name}</h3>
            <Button variant="outline" asChild>
              <Link href={product.button.href}>{product.button.text}</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

const FeatureSections = ({ selectedProduct }: { selectedProduct: number }) => (
  <>
    {comparisonFeatures.map((section, sectionIndex) => (
      <div key={sectionIndex} className="">
        <div className="border-primary/40 border-b py-4">
          <h3 className="text-lg font-semibold">{section.category}</h3>
        </div>
        {section.features.map((feature, featureIndex) => (
          <div
            key={featureIndex}
            className="text-foreground grid grid-cols-2 font-medium max-md:border-b md:grid-cols-4"
          >
            <span className="inline-flex items-center py-4">
              {feature.name}
            </span>
            {/* Mobile View - Only Selected Product */}
            <div className="md:hidden">
              <div className="flex items-center gap-1 py-4 md:border-b">
                {renderFeatureValue(
                  [feature.pdialer, feature.oneminyt, feature.tavonnai][
                    selectedProduct
                  ],
                )}
              </div>
            </div>
            {/* Desktop View - All Products */}
            <div className="hidden md:col-span-3 md:grid md:grid-cols-3 md:gap-4">
              {[feature.pdialer, feature.oneminyt, feature.tavonnai].map(
                (value, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1 border-b py-4"
                  >
                    {renderFeatureValue(value)}
                  </div>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    ))}
  </>
);
