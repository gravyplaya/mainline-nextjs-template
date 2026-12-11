import Link from "next/link";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const products = [
  {
    name: "PDialer",
    description: "A fast, dependable dialer for outbound calling.",
    features: [
      "Power and preview dialing",
      "Click-to-call and list import",
      "Automatic call logging",
      "Voicemail drop",
    ],
    cta: { text: "Get started", href: "/contact" },
  },
  {
    name: "1minyt",
    description: "One-minute videos, made fast.",
    features: [
      "One-minute video format",
      "Quick templates and editing",
      "Automatic captions",
      "Social-ready exports",
    ],
    cta: { text: "Get started", href: "/contact" },
  },
  {
    name: "TavonnAI",
    description: "Private AI that runs on your own hardware.",
    features: [
      "Runs on your own hardware",
      "Works fully offline",
      "Your data stays with you",
      "Custom builds for your workflow",
    ],
    cta: { text: "Learn more", href: "/#resource-allocation" },
  },
];

export const Products = ({ className }: { className?: string }) => {
  return (
    <section className={cn("py-28 lg:py-32", className)}>
      <div className="container max-w-5xl">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
            Products
          </h2>
          <p className="text-muted-foreground mx-auto max-w-xl leading-snug text-balance">
            Three free tools built with the same philosophy — technology that
            works for you. Call faster with PDialer, create quick videos with
            1minyt, and keep AI private with TavonnAI.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-5 text-start md:mt-12 md:grid-cols-3 lg:mt-20">
          {products.map((product) => (
            <Card
              key={product.name}
              className={cn(
                product.name === "TavonnAI" &&
                  "outline-primary origin-top outline-4",
              )}
            >
              <CardContent className="flex flex-col gap-7 px-6 py-5">
                <div className="space-y-2">
                  <h3 className="text-foreground font-semibold">
                    {product.name}
                  </h3>
                  <div className="text-muted-foreground text-lg font-medium">
                    Free
                  </div>
                  <span className="text-muted-foreground text-sm">
                    {product.description}
                  </span>
                </div>

                <div className="space-y-3">
                  {product.features.map((feature) => (
                    <div
                      key={feature}
                      className="text-muted-foreground flex items-center gap-1.5"
                    >
                      <Check className="size-5 shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-fit"
                  variant={product.name === "TavonnAI" ? "default" : "outline"}
                  asChild
                >
                  <Link href={product.cta.href}>{product.cta.text}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
