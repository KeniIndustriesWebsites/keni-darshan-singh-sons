import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-(--line) bg-(--bg-1)">
      <div className="layout-shell grid gap-6 py-9 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="relative mb-3 h-[72px] w-20 overflow-hidden">
            <Image
              src="/darshansinghandsons.png"
              alt="Darshan Singh and Sons logo"
              fill
              sizes="80px"
              className="object-contain"
            />
          </div>
          <p className="headline text-xl font-extrabold text-(--ink-0)">Darshan Singh and Sons</p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-(--ink-1)">
            Trading company supplying die cast and forged industrial components
            for buyers looking for practical pricing, responsive communication,
            and reliable dispatch support.
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.14em] text-(--ink-1)">
            GSTIN: 03DKLPS7784F1ZL
          </p>
        </div>

        <div className="grid gap-1 text-sm leading-7 text-(--ink-1) md:justify-end md:text-right">
          <p>
            <span className="font-semibold text-(--ink-0)">Proprietor:</span> Kuldeep
            Singh
          </p>
          <p>
            <span className="font-semibold text-(--ink-0)">Phone:</span> +91 95593
            90355, +91 86993 06197
          </p>
          <p>
            <span className="font-semibold text-(--ink-0)">Email:</span>{" "}
            info.darshansinghandsons@gmail.com
          </p>
          <p>
            <span className="font-semibold text-(--ink-0)">Address:</span> 1, Aman
            Nagar, Bridge Salem Tabri, Peeru Banda Road, Ludhiana, Punjab 141008
          </p>
        </div>
      </div>
    </footer>
  );
}
