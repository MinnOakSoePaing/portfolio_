
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <section className="section-container flex min-h-svh flex-col justify-center py-20">

        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-muted">
          Design & Development — Portfolio
        </p>

        <h1 className="font-display text-[clamp(4rem,10vw,9rem)] font-medium leading-[0.85] tracking-tight">
          Beyond
          <br />
          <span className="italic">the code.</span>
        </h1>

        <div className="mt-10 max-w-md">
          <h2 className="font-semibold">
            Minn Oak Soe Paing
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            Creative developer exploring the intersection
            of design, technology and human experience.
          </p>
        </div>

        <div className="mt-8">
          <button className="glass inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm transition-transform hover:scale-105">
            Explore my work
            <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Color palette test */}
        <div className="mt-12 grid max-w-md grid-cols-3 gap-3 sm:grid-cols-6">
          {[
            "#E9E4CF",
            "#CAD8C5",
            "#C3AF83",
            "#7E8F6A",
            "#607742",
            "#3E4D2A",
          ].map((color) => (
            <div
              key={color}
              className="aspect-square rounded-xl border border-border"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        {/* Myanmar font test */}
        <p lang="my" className="mt-8 font-mm text-lg">
          မင်္ဂလာပါ။ ကျွန်တော့်ရဲ့ Portfolio မှ ကြိုဆိုပါတယ်။
        </p>

      </section>
    </main>
  );
}
