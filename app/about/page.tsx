const strengths = [
  "Dedicated trading support for die cast and forged industrial components",
  "Fast quotation support based on quantity, material, and dispatch needs",
  "Structured follow-up from requirement confirmation to delivery",
  "Clear positioning as product supplier, not machinery trader",
];

const profile = [
  "Company Name: M/S Darshan Singh and Sons",
  "Constitution: Proprietorship",
  "Proprietor: Kuldeep Singh",
  "Business model: Trading",
  "Focus: Die cast and forged component supply",
  "Machinery trading: Not offered",
  "GSTIN: 03DKLPS7784F1ZL",
];

export default function AboutPage() {
  return (
    <div className="layout-shell py-8 md:py-12">
      <section data-reveal="up" className="panel p-6 md:p-9">
        <span className="tone-chip">About Us</span>
        <h1 className="headline mt-4 text-3xl text-(--ink-0) md:text-4xl">
          About Darshan Singh and Sons
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-(--ink-1)">
          Darshan Singh and Sons is a component trading company based in
          Ludhiana, Punjab. We support industrial buyers with supply of die cast
          and forged products for electrical, automotive, and general engineering
          applications.
        </p>

        <div className="mt-7 grid gap-4 lg:grid-cols-2">
          <article className="tile p-5">
            <h2 className="headline text-2xl text-(--ink-0)">Core Strengths</h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              {strengths.map((item) => (
                <li key={item} className="rounded-xl bg-(--bg-2) px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="tile p-5">
            <h2 className="headline text-2xl text-(--ink-0)">Business Snapshot</h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              {profile.map((line) => (
                <li key={line} className="rounded-xl bg-(--bg-2) px-3 py-2">
                  {line}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section data-reveal="up" className="panel mt-8 p-6 md:p-8">
        <h2 className="headline text-2xl text-(--ink-0) md:text-3xl">
          Address and Operations
        </h2>
        <p className="mt-3 text-sm leading-7 text-(--ink-1)">
          Address: 1, Aman Nagar, Bridge Salem Tabri, Peeru Banda Road,
          Ludhiana, Punjab 141008.
        </p>
        <p className="mt-2 text-sm leading-7 text-(--ink-1)">
          We supply component products only. This website does not list or trade
          die casting machines.
        </p>
      </section>
    </div>
  );
}
