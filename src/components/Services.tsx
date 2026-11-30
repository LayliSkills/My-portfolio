import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { services } from "../data/profile";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow">My Services</p>
            <h2 className="h-section mt-4">
              What I&apos;m
              <br />
              Offering
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-md lg:text-right">
            <p className="text-neutral-400">
              Software that solves real problems, and teaching that turns curious learners into capable builders.
            </p>
            <a href="#contact" className="btn-light mt-6">
              Work With Me
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="card group relative h-full overflow-hidden p-7"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-jade/0 blur-3xl transition duration-500 group-hover:bg-jade/20" />
                <div className="relative flex items-start gap-3">
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-white text-ink transition group-hover:bg-jade-soft">
                    <s.icon size={24} strokeWidth={1.75} />
                  </span>
                  <span className="mt-1 grid grid-cols-4 gap-1 opacity-30" aria-hidden>
                    {Array.from({ length: 16 }).map((_, k) => (
                      <span key={k} className="h-0.5 w-0.5 rounded-full bg-white" />
                    ))}
                  </span>
                </div>
                <h3 className="relative mt-8 font-display text-2xl font-medium text-white">{s.title}</h3>
                <p className="relative mt-1 text-sm text-jade-soft/80">{s.sub}</p>
                <p className="relative mt-4 text-sm leading-relaxed text-neutral-400">{s.body}</p>
                <a
                  href="#contact"
                  className="relative mt-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-200 transition group-hover:gap-3 group-hover:text-white"
                >
                  Let&apos;s discuss <ArrowRight size={15} />
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
