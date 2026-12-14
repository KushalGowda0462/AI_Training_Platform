/** Shared layout for the legal pages: title, last-updated date, then the text. */
export default function PolicyPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <section className="bg-[#FAFAF8] border-t border-[#E7E2D8] flex-1">
      <div className="container-content w-full py-12 lg:py-16">
        <article className="policy mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <div className="gold-divider mx-auto" />
            <h1 className="section-title text-[#0F172A] mb-2">{title}</h1>
            <p className="text-sm text-[#64748B]">Last updated: {updated}</p>
          </div>
          {children}
        </article>
      </div>
    </section>
  );
}
