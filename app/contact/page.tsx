export default function ContactPage() {
  return (
    <div className="layout-shell py-8 md:py-12">
      <section data-reveal="up" className="panel p-6 md:p-9">
        <span className="tone-chip">Contact Us</span>
        <h1 className="headline mt-4 text-3xl text-(--ink-0) md:text-4xl">
          Contact Darshan Singh and Sons
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-(--ink-1)">
          Share your requirement by phone or email and our team will respond with
          product availability, quantity options, and delivery timelines.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article data-reveal="left" className="tile p-5 md:p-6">
            <h2 className="headline text-2xl text-(--ink-0)">Business Desk</h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              <p>
                <span className="font-semibold text-(--ink-0)">Company Name:</span>{" "}
                M/S Darshan Singh and Sons
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Phone:</span> +91
                95593 90355
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Alternate Phone:</span>{" "}
                +91 86993 06197
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Email:</span>{" "}
                info.darshansinghandsons@gmail.com
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Address:</span> 1,
                Aman Nagar, Bridge Salem Tabri, Peeru Banda Road, Ludhiana,
                Punjab 141008
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Proprietor:</span>{" "}
                Kuldeep Singh
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Working Hours:</span>{" "}
                Monday to Saturday, 9:30 AM to 7:00 PM
              </p>
            </div>

            <div className="shine-divider mt-5" />

            <div className="mt-5 flex flex-wrap gap-3">
              <a href="tel:+919559390355" className="cta cta-main">
                Call Now
              </a>
              <a href="mailto:info.darshansinghandsons@gmail.com" className="cta cta-alt">
                Email Requirement
              </a>
            </div>
          </article>

          <article data-reveal="right" className="tile p-5 md:p-6">
            <h2 className="headline text-2xl text-(--ink-0)">
              Checklist Before You Contact
            </h2>
            <p className="mt-3 text-sm leading-7 text-(--ink-1)">
              Sharing these details early helps us provide a faster and more
              accurate component quote.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-(--ink-1)">
              <li className="rounded-xl bg-(--bg-2) px-3 py-2">
                Component name and application
              </li>
              <li className="rounded-xl bg-(--bg-2) px-3 py-2">
                Material/alloy grade and drawing or sample reference
              </li>
              <li className="rounded-xl bg-(--bg-2) px-3 py-2">
                Quantity requirement and preferred delivery schedule
              </li>
              <li className="rounded-xl bg-(--bg-2) px-3 py-2">
                Delivery location and commercial requirement
              </li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}
