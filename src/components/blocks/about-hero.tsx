import { DashedLine } from "@/components/dashed-line";

const stats = [
  {
    value: "2015",
    label: "Founded",
  },
  {
    value: "100%",
    label: "Founder & team owned",
  },
  {
    value: "0",
    label: "Customers lost",
  },
];

export function AboutHero() {
  return (
    <section className="">
      <div className="container flex max-w-5xl flex-col justify-between gap-8 md:gap-20 lg:flex-row lg:items-center lg:gap-24 xl:gap-24">
        <div className="flex-[1.5]">
          <h1 className="text-3xl tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Making AI work for people.
          </h1>

          <p className="text-muted-foreground mt-5 text-2xl md:text-3xl lg:text-4xl">
            Tavonni helps people and businesses work with AI — through
            education, strategy, and custom builds.
          </p>

          <p className="text-muted-foreground mt-8 hidden max-w-lg space-y-6 text-lg text-balance md:block lg:mt-12">
            At Tavonni, we&apos;re dedicated to helping people and teams work
            with AI — so it amplifies them instead of replacing them. Our
            mission is to give our customers a real edge: practical AI skills,
            sound strategy, and tools that fit the way you actually work.
            <br />
            <br />
            We&apos;re customer-obsessed — investing the time to understand
            every aspect of your workflow so we can help you operate better than
            ever before. We&apos;re all in this together because your success is
            our success. In our history as a company, we&apos;ve never lost a
            customer, because when you succeed with AI, so do we.
          </p>
        </div>

        <div
          className={`relative flex flex-1 flex-col justify-center gap-3 pt-10 lg:pt-0 lg:pl-10`}
        >
          <DashedLine
            orientation="vertical"
            className="absolute top-0 left-0 max-lg:hidden"
          />
          <DashedLine
            orientation="horizontal"
            className="absolute top-0 lg:hidden"
          />
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <div className="font-display text-4xl tracking-wide md:text-5xl">
                {stat.value}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
