import React from "react";

const values = [
  {
    title: "Planning",
    text: "Anticipating and preparing for the future is key to how we function.",
  },
  {
    title: "Professionalism",
    text: "We strive to do our jobs better every day — responsible, goal oriented, well trained, prudent, accurate and timely.",
  },
  {
    title: "Aligning interest",
    text: "We create and work toward common goals with employees, business partners, consultants and regulators.",
  },
  {
    title: "Helping others",
    text: "We help build a better sector and community where we operate, conserving energy and protecting the environment.",
  },
  {
    title: "Good stewards",
    text: "We seek to conserve energy and operate as responsible stewards across our value chain.",
  },
];

export default function ValuesSection() {
  return (
    <section className="bg-slate-950 py-16 text-white">
      <div className="site-container mx-auto max-w-6xl">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/95 p-10 shadow-2xl shadow-slate-950/20">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-secondary/70">Our Values</p>
            <h2 className="mt-4 font-heading text-3xl font-bold sm:text-4xl">Guiding principles for every partnership</h2>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Quality, reliable and timely supply of petroleum products — guided by values that shape the way we serve clients and communities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <h3 className="font-heading text-xl font-semibold text-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
