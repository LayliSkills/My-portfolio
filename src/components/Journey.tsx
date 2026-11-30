import { motion } from "framer-motion";
import { journey } from "../data/profile";
import Reveal from "./Reveal";

export default function Journey() {
  return (
    <section id="journey" className="py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Experience</p>
          <h2 className="h-section mt-4">
            My
            <br />
            Journey
          </h2>
          <p className="mt-6 max-w-sm text-neutral-400">
            Four roles, one mission: use technology and education to create opportunity in Somalia and beyond.
          </p>
        </Reveal>

        <ol className="relative border-l border-white/10">
          {journey.map((j, i) => (
            <motion.li
              key={j.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative pb-12 pl-8 last:pb-0 sm:pl-12"
            >
                <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-ink bg-neutral-600 ring-4 ring-ink transition group-hover:bg-jade" />
                <div className="card p-6 transition group-hover:border-jade/30 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium text-white">{j.role}</h3>
                    <span className="rounded-full border border-jade/30 bg-jade/10 px-3 py-1 text-xs text-jade-soft">
                      {j.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-neutral-400">{j.org}</p>
                  <p className="mt-4 leading-relaxed text-neutral-300">{j.text}</p>
                </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
