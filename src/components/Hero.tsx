import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile, stats } from "../data/profile";
import Counter from "./Counter";
import SocialIcons from "./SocialIcons";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="home" className="grain relative isolate overflow-hidden pb-16 pt-28 lg:pb-0 lg:pt-20">
      {/* ambient glow + faint grid */}
      <div className="pointer-events-none absolute left-1/2 top-[-12%] -z-10 h-[760px] w-[760px] -translate-x-1/2 rounded-full bg-jade-deep/70 blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)]" />

      <div className="container-x grid items-center gap-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1fr_minmax(0,380px)_1fr] lg:gap-10">
        {/* intro */}
        <div className="relative z-10 order-2 lg:order-1">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="font-display text-6xl font-light leading-none tracking-tight text-white sm:text-7xl lg:text-6xl xl:text-7xl 2xl:text-8xl"
          >
            Hi! <span className="font-medium">{profile.firstName}</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.8 }}>
            <p className="eyebrow mt-7 !text-base !text-neutral-200">{profile.title}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.roles.slice(1).map((r) => (
                <span key={r} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-neutral-300">
                  {r}
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-300">{profile.tagline}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#contact" className="btn-light">
              Let&apos;s Talk <ArrowUpRight size={16} />
            </a>
            {profile.cvUrl ? (
              <a href={profile.cvUrl} download className="btn-ghost">
                Download CV <Download size={16} />
              </a>
            ) : (
              <a href="#services" className="btn-ghost">
                What I Do
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex items-center gap-4"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full border border-jade/40 bg-jade/10 text-jade-soft">
              <MapPin size={18} />
            </span>
            <div className="text-sm leading-tight">
              <p className="font-semibold text-white">Based in Bosaso</p>
              <p className="text-neutral-400">Puntland, Somalia</p>
            </div>
          </motion.div>

          <SocialIcons className="mt-8" />
        </div>

        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease }}
          className="relative order-1 mx-auto w-full max-w-[380px] lg:order-2 lg:-mt-16 lg:self-center"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-[999px] border border-white/10 bg-ink-800 shadow-[0_0_80px_-20px_rgba(47,191,127,.45)]">
            <img
              src="/images/hero.jpeg"
              alt="Mohamud Said"
              className="h-full w-full object-cover object-[50%_15%] [filter:saturate(.8)_contrast(1.05)_brightness(.92)]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-jade-deep/40 via-transparent to-transparent mix-blend-multiply" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="absolute -left-2 bottom-20 rounded-xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-2xl backdrop-blur sm:-left-10"
          >
            <p className="text-[11px] uppercase tracking-widest text-neutral-400">{profile.companyRole}</p>
            <p className="font-display text-lg font-semibold text-white">{profile.company}</p>
          </motion.div>
        </motion.div>

        {/* stats */}
        <div className="order-3 grid grid-cols-3 gap-4 lg:w-48 lg:grid-cols-1 lg:gap-0 lg:justify-self-end lg:divide-y lg:divide-white/10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.6, ease }}
              className="text-center lg:py-7 lg:text-right"
            >
              <p className="font-display text-3xl font-medium text-white sm:text-4xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs text-neutral-400 sm:text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
