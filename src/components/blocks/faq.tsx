import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const categories = [
  {
    title: "Working with AI",
    questions: [
      {
        question: "Will AI replace me?",
        answer:
          "Not if you know how to use it — that's the whole point of what we do. We teach people and teams to work with AI so it becomes leverage, not a threat. The people most at risk are the ones who never learn, and that's a fixable problem.",
      },
      {
        question: "Do we need a technical background for your workshops?",
        answer:
          "No. We design sessions for the team you actually have — from non-technical staff to senior engineers. Everyone leaves with something they can use the next day.",
      },
      {
        question:
          "We've tried AI tools before and nothing stuck. How are you different?",
        answer:
          "We start with your real workflows, not tool demos. If AI isn't the right answer for a problem, we'll tell you straight. No fluff, just results.",
      },
    ],
  },
  {
    title: "TavonnAI",
    questions: [
      {
        question: "What is TavonnAI?",
        answer:
          "TavonnAI is our private AI platform. It runs entirely on your own hardware with no cloud dependency and no accounts — your data stays with you, full stop.",
      },
      {
        question: "Does TavonnAI need an internet connection?",
        answer:
          "No. Once set up, TavonnAI runs fully offline. That's the point: AI you can trust with sensitive work, anywhere.",
      },
      {
        question: "Can TavonnAI run on the machines we already have?",
        answer:
          "In most cases, yes. We'll size it to your hardware during consultation and only recommend upgrades if they're genuinely needed.",
      },
    ],
  },
  {
    title: "Engagements",
    questions: [
      {
        question: "How do engagements work?",
        answer:
          "We start with a conversation about where you are and where you want to be. From there we propose a plan — a workshop series, a consultation track, a custom build, or a combination.",
      },
      {
        question: "What does it cost?",
        answer:
          "It depends on scope, and we're upfront about it. Tell us your budget and constraints, and we'll tell you honestly what it will get you.",
      },
      {
        question: "Can you help us self-host tools we already use?",
        answer:
          "Yes — consolidating subscriptions and moving to self-hosted tools is one of our specialties. We'll find the right setup for your team and budget.",
      },
    ],
  },
];

export const FAQ = ({
  headerTag = "h2",
  className,
  className2,
}: {
  headerTag?: "h1" | "h2";
  className?: string;
  className2?: string;
}) => {
  return (
    <section className={cn("py-28 lg:py-32", className)}>
      <div className="container max-w-5xl">
        <div className={cn("mx-auto grid gap-16 lg:grid-cols-2", className2)}>
          <div className="space-y-4">
            {headerTag === "h1" ? (
              <h1 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
                Got questions? We&apos;ve got answers.
              </h1>
            ) : (
              <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
                Got questions? We&apos;ve got answers.
              </h2>
            )}
            <p className="text-muted-foreground max-w-md leading-snug lg:mx-auto">
              Whether you&apos;re upskilling a team, planning a move to private
              AI, or rescuing a vibe-coded app — we&apos;re happy to talk it
              through first. No pressure, no jargon.{" "}
              <Link href="/contact" className="underline underline-offset-4">
                get in touch
              </Link>
              .
            </p>
          </div>

          <div className="grid gap-6 text-start">
            {categories.map((category, categoryIndex) => (
              <div key={category.title} className="">
                <h3 className="text-muted-foreground border-b py-4">
                  {category.title}
                </h3>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, i) => (
                    <AccordionItem key={i} value={`${categoryIndex}-${i}`}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
