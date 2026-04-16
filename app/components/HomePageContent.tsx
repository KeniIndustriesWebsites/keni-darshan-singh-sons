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

const categoryStrips = [
  {
    id: "01",
    label: "Category 01",
    title: "Die Cast Solutions",
    detail:
      "High-pressure aluminum and zinc die cast components supplied for weight-critical and high-volume industrial programs.",
    tags: ["Aluminum", "Zinc", "Magnesium"],
    imageLabel: "Die-cast production stream",
    imageHint: "Molten metal, precision molds, controlled finish",
    gradient: "linear-gradient(135deg, #003331 0%, #004b49 54%, #022725 100%)",
    tone: "dark",
  },
  {
    id: "02",
    label: "Category 02",
    title: "Forged Performance",
    detail:
      "Open and closed die forged parts for demanding load conditions where tensile performance and fatigue resistance are essential.",
    tags: ["Hot Forging", "Upset Forging", "Precision"],
    imageLabel: "Forged parts line",
    imageHint: "Heavy-duty blanks, controlled grain flow, machining-ready",
    gradient: "linear-gradient(135deg, #eae8e3 0%, #f5f3ee 58%, #ffffff 100%)",
    tone: "light",
  },
];

const industries = [
  {
    title: "Automotive",
    detail: "Drivetrain, suspension, and precision metal systems.",
  },
  {
    title: "Infrastructure",
    detail: "Heavy structural connection and support parts.",
  },
  {
    title: "Power Grid",
    detail: "Components for distribution and transmission hardware.",
  },
  {
    title: "Agri Tech",
    detail: "Rugged parts for equipment and utility frames.",
  },
];

const trustSignals = [
  { value: "0%", label: "Rejection target" },
  { value: "ISO", label: "Certified sourcing" },
  { value: "500+", label: "Catalog SKUs" },
  { value: "24h", label: "Support response" },
];

export function HomePageContent() {
  return (
    <div className="layout-shell py-8 md:py-12">
      <section data-reveal="up" className="panel hero-grid overflow-hidden p-6 md:p-10">
        <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="pointer-events-none absolute -right-8 -top-20 hidden lg:block">
            <p className="headline text-[11rem] leading-none text-(--brand)/10">DSS</p>
          </div>

          <div>
            <span className="tone-chip slide-up">Precision Trading Since 1978</span>
            <h1 className="headline slide-up delay-a mt-5 text-4xl leading-[0.86] text-(--ink-0) md:text-7xl">
              THE CORE OF
              <span
                className="block text-transparent"
                style={{ WebkitTextStroke: "1px var(--brand)", letterSpacing: "-0.02em" }}
              >
                HEAVY INDUSTRY
              </span>
            </h1>

            <div className="soft-fade delay-b mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
              <p className="border-l-4 border-(--signal) pl-4 text-sm leading-7 text-(--ink-1) md:max-w-md md:text-base">
                Supplying industrial buyers with die cast and forged component products.
                We do not trade machinery; we focus on precision parts for reliable
                procurement and dispatch continuity.
              </p>
              <Link href="/products" className="cta cta-main">
                Explore Portfolio
              </Link>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <article className="tile p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-(--ink-1)">Model</p>
                <p className="mt-2 text-lg font-black text-(--ink-0)">Trading</p>
              </article>
              <article className="tile p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-(--ink-1)">Scope</p>
                <p className="mt-2 text-lg font-black text-(--ink-0)">Die Cast + Forged</p>
              </article>
              <article className="tile p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-(--ink-1)">Base</p>
                <p className="mt-2 text-lg font-black text-(--ink-0)">Ludhiana</p>
              </article>
            </div>
          </div>

          <aside data-reveal="right" className="tile p-4 md:p-5">
            <div className="flex aspect-[4/5] items-end bg-(--bg-3) p-5">
              <div className="w-full bg-(--brand) p-4 text-white">
                <p className="text-[0.62rem] uppercase tracking-[0.2em] text-white/70">Component Focus</p>
                <p className="mt-2 headline text-2xl uppercase">Parts. Not Machines.</p>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  Procurement support for die cast and forged products only.
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="bg-(--bg-1) p-3">
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-(--ink-1)">Experience</p>
                <p className="headline mt-1 text-2xl text-(--brand)">45+</p>
              </div>
              <div className="bg-(--bg-1) p-3">
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-(--ink-1)">Response</p>
                <p className="headline mt-1 text-2xl text-(--signal)">24h</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mt-8 space-y-8">
        {categoryStrips.map((category, index) => (
          <article
            key={category.id}
            data-reveal={index % 2 === 0 ? "left" : "right"}
            className="panel p-6 md:p-8"
          >
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className={`md:col-span-7 ${index % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-(--signal)">
                  {category.label}
                </p>
                <h2 className="headline mt-3 text-4xl leading-[0.9] text-(--ink-0) md:text-6xl">
                  {category.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-(--ink-1) md:text-base">
                  {category.detail}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {category.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-(--bg-2) px-3 py-2 text-[0.64rem] font-bold uppercase tracking-[0.2em] text-(--ink-1)"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`md:col-span-5 ${index % 2 === 0 ? "md:order-2" : "md:order-1"}`}>
                <div
                  className="flex h-60 items-end p-5 md:h-72"
                  style={{ background: category.gradient }}
                >
                  <div
                    className={`w-full p-4 ${
                      category.tone === "dark" ? "bg-white/12 text-white" : "bg-black/6 text-(--ink-0)"
                    }`}
                  >
                    <p className="text-[0.62rem] uppercase tracking-[0.2em] opacity-80">
                      {category.imageLabel}
                    </p>
                    <p className="mt-2 text-sm leading-6 opacity-90">{category.imageHint}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section data-reveal="up" className="panel mt-8 p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="headline text-4xl leading-[0.9] text-(--ink-0) md:text-6xl">
            INDUSTRIES
            <br />
            WE POWER
          </h2>
          <p className="max-w-sm text-xs uppercase tracking-[0.2em] text-(--ink-1)">
            Reliability across infrastructure, manufacturing, and industrial logistics.
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-4 md:grid-rows-2">
          <article className="md:col-span-2 md:row-span-2 bg-(--brand) p-6 text-white">
            <p className="text-[0.66rem] uppercase tracking-[0.2em] text-white/70">Category 01</p>
            <h3 className="headline mt-3 text-4xl uppercase md:text-5xl">{industries[0].title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/80">{industries[0].detail}</p>
          </article>

          <article className="bg-(--bg-2) p-5 md:col-span-2">
            <h3 className="headline text-3xl uppercase text-(--ink-0)">{industries[1].title}</h3>
            <p className="mt-2 text-sm leading-7 text-(--ink-1)">{industries[1].detail}</p>
          </article>

          <article className="bg-(--signal-strong) p-5 text-white">
            <h3 className="headline text-2xl uppercase">{industries[2].title}</h3>
            <p className="mt-2 text-sm leading-7 text-white/80">{industries[2].detail}</p>
          </article>

          <article className="bg-(--bg-3) p-5">
            <h3 className="headline text-2xl uppercase text-(--ink-0)">{industries[3].title}</h3>
            <p className="mt-2 text-sm leading-7 text-(--ink-1)">{industries[3].detail}</p>
          </article>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.92fr]">
        <article data-reveal="left" className="panel p-6 md:p-8">
          <h2 className="headline text-2xl text-(--ink-0) md:text-3xl">Quality Signals</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {trustSignals.map((signal) => (
              <div key={signal.label} className="tile p-4">
                <p className="headline text-4xl text-(--brand)">{signal.value}</p>
                <p className="mt-2 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-(--ink-1)">
                  {signal.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {highlights.map((item) => (
              <div key={item.title} className="tile p-4">
                <p className="font-semibold text-(--ink-0)">{item.title}</p>
                <p className="mt-1 text-sm leading-7 text-(--ink-1)">{item.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <article data-reveal="right" className="panel bg-(--brand) p-6 text-white md:p-8">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-white/65">
            Start Your Procurement
          </p>
          <h2 className="headline mt-3 text-4xl leading-[0.9] md:text-5xl">
            Get a Practical
            <br />
            Supply Quote
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/80">
            Share part name, material grade, quantity, and delivery location.
            We respond with clear supply options and lead-time direction.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="cta bg-(--signal-strong) text-white">
              Get a Quote
            </Link>
            <Link
              href="/products"
              className="cta border border-white/70 bg-transparent text-white hover:border-white"
            >
              Browse Catalog
            </Link>
          </div>

          <div className="mt-8 space-y-2 text-sm text-white/85">
            <p>
              <span className="font-semibold text-white">Sales:</span> +91 95593 90355
            </p>
            <p>
              <span className="font-semibold text-white">Support:</span> +91 86993 06197
            </p>
            <p>
              <span className="font-semibold text-white">Email:</span> info.darshansinghandsons@gmail.com
            </p>
          </div>
        </article>
      </section>
    </div>
  );
}
