import Link from "next/link";

const highlights = [
  {
    title: "Dedicated Product Trading Desk",
    detail:
      "Darshan Singh and Sons focuses on B2B supply of die cast and forged metal components.",
  },
  {
    title: "Component-Focused Portfolio",
    detail:
      "We deal in component products only and do not trade industrial machines.",
  },
  {
    title: "Reliable Dispatch Coordination",
    detail:
      "Order handling from requirement finalization to dispatch planning is coordinated through one team.",
  },
];

const dieCastProducts = [
  "Electrical junction box housings",
  "LED street light housings",
  "Door handle and lock bodies",
  "Motor end covers and pump casings",
];

const forgedProducts = [
  "Forged flange rings",
  "Forged gear blanks",
  "Near-net forged preforms",
  "Batch-based forged component supply",
];

const sectors = [
  "Electrical hardware manufacturers",
  "Lighting equipment OEMs",
  "Pump and fluid handling manufacturers",
  "Automotive ancillaries",
  "General engineering units",
  "Contract assembly suppliers",
];

const workflow = [
  "Requirement discussion with part usage context",
  "Specification and material confirmation",
  "Commercial offer with quantity and lead-time options",
  "Dispatch planning and delivery follow-up",
];

export function HomePageContent() {
  return (
    <div className="layout-shell py-8 md:py-12">
      <section data-reveal="up" className="panel hero-grid overflow-hidden p-6 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="tone-chip slide-up">Ludhiana, Punjab | M/S Darshan Singh and Sons</span>
            <h1 className="headline slide-up delay-a mt-5 text-3xl leading-tight text-(--ink-0) md:text-5xl">
              Die Cast and Forged Product Trading for Industrial Buyers
            </h1>
            <p className="soft-fade delay-b mt-5 max-w-2xl text-base leading-8 text-(--ink-1) md:text-lg">
              Darshan Singh and Sons supplies non-machine industrial products,
              primarily die cast and forged components. We support buyers with
              practical quantity planning, quality-focused supply, and responsive
              order coordination.
            </p>

            <div className="soft-fade delay-c mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="cta cta-main">
                Explore Product Portfolio
              </Link>
              <Link href="/about" className="cta cta-alt">
                About Darshan Singh and Sons
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <article className="tile p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-(--ink-1)">Model</p>
                <p className="mt-1 text-lg font-extrabold text-(--ink-0)">Trading</p>
              </article>
              <article className="tile p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-(--ink-1)">Offerings</p>
                <p className="mt-1 text-lg font-extrabold text-(--ink-0)">Die Cast + Forged Parts</p>
              </article>
              <article className="tile p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-(--ink-1)">Target</p>
                <p className="mt-1 text-lg font-extrabold text-(--ink-0)">B2B Buyers</p>
              </article>
            </div>
          </div>

          <aside data-reveal="right" className="tile hover-float p-5 md:p-6">
            <p className="tone-chip">Key Advantages</p>
            <h2 className="headline mt-4 text-2xl text-(--ink-0)">
              Why buyers choose us
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-(--ink-1)">
              {highlights.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold text-(--ink-0)">{item.title}</p>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
            <div className="shine-divider mt-5" />
            <p className="mt-4 rounded-xl bg-(--bg-2) px-3 py-2 text-sm text-(--ink-1)">
              GSTIN: 03DKLPS7784F1ZL | Proprietor: Kuldeep Singh
            </p>
          </aside>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <article data-reveal="left" className="panel p-6 md:p-7">
          <h2 className="headline text-2xl text-(--ink-0)">Die Cast Product Range</h2>
          <p className="mt-3 text-sm leading-7 text-(--ink-1)">
            We trade commonly demanded die cast parts for electrical,
            lighting, and industrial assemblies.
          </p>
          <ul className="mt-4 grid gap-3 text-sm text-(--ink-1)">
            {dieCastProducts.map((capability) => (
              <li key={capability} className="tile p-3">
                {capability}
              </li>
            ))}
          </ul>
        </article>

        <article data-reveal="right" className="panel p-6 md:p-7">
          <h2 className="headline text-2xl text-(--ink-0)">Forged Product Range</h2>
          <p className="mt-3 text-sm leading-7 text-(--ink-1)">
            Along with die cast parts, we support forged component requirements
            for industrial applications.
          </p>
          <ul className="mt-4 grid gap-3 text-sm text-(--ink-1)">
            {forgedProducts.map((capability) => (
              <li key={capability} className="tile p-3">
                {capability}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section data-reveal="up" className="panel mt-8 p-6 md:p-8">
        <div className="grid gap-7 lg:grid-cols-[1fr_1fr]">
          <article>
            <h2 className="headline text-2xl text-(--ink-0)">Industries and Buyer Segments</h2>
            <p className="mt-2 text-sm leading-7 text-(--ink-1)">
              Our supply model is suited for industrial buyers who need
              consistent component sourcing from a responsive trading desk.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {sectors.map((sector) => (
                <li key={sector} className="tile p-3 text-sm text-(--ink-1)">
                  {sector}
                </li>
              ))}
            </ul>
          </article>

          <article>
            <h2 className="headline text-2xl text-(--ink-0)">Execution Workflow</h2>
            <p className="mt-2 text-sm leading-7 text-(--ink-1)">
              A clear sequence from enquiry to dispatch helps reduce delay and
              keeps procurement decisions straightforward.
            </p>
            <ol className="mt-4 space-y-3">
              {workflow.map((step, index) => (
                <li key={step} className="tile flex items-center gap-3 p-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-(--brand) text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <span className="text-sm text-(--ink-1)">{step}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      <section data-reveal="up" className="panel mt-8 p-6 md:p-8">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="headline text-2xl text-(--ink-0) md:text-3xl">
              Share your part requirement for a quick quote
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-(--ink-1)">
              Tell us the part name, material grade, required quantity, and
              delivery location. Our team will respond with supply options and
              lead-time clarity.
            </p>
          </div>
          <Link href="/contact" className="cta cta-main">
            Contact Darshan Singh and Sons
          </Link>
        </div>
      </section>
    </div>
  );
}
