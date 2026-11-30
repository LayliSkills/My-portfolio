import { Mail, MapPin, Phone, Briefcase } from "lucide-react";
import { profile, skills } from "../data/profile";
import Reveal from "./Reveal";

export default function About() {
  const facts = [
    { icon: Briefcase, label: "Company", value: `${profile.companyRole}, ${profile.company}` },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phone}` },
  ];

  return (
    <section id="about" className="relative border-y border-white/5 bg-ink-900 py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 -z-0 rounded-[2rem] bg-gradient-to-br from-jade/25 via-transparent to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <img
              src="/images/portrait.jpg"
              alt="Portrait of Mohamud Said"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-6 -right-3 rounded-2xl border border-white/10 bg-ink-800 px-5 py-4 shadow-2xl sm:-right-8">
            <p className="font-display text-3xl font-semibold text-white">4-in-1</p>
            <p className="text-xs text-neutral-400">Developer · Lecturer · Educator · Founder</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">About Me</p>
            <h2 className="h-section mt-4">
              Code, classrooms
              <br />& community
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-4 text-lg leading-relaxed text-neutral-300">
              <p>
                I&apos;m <span className="text-white">Mohamud Said</span>, a software developer and university lecturer
                from Bosaso, Puntland. I build practical digital products and teach the skills behind them.
              </p>
              <p className="text-neutral-400">
                As Founder &amp; CEO of <span className="text-jade-soft">Layli Skills</span>, I work to close the gap between
                education and industry, giving young Somalis the hands-on technology skills employers need. In and out of
                the lecture hall, I care about clear thinking, clean code and real-world impact.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 text-jade-soft">
                    <f.icon size={17} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs uppercase tracking-wider text-neutral-500">{f.label}</dt>
                    <dd className="truncate text-sm text-white">
                      {f.href ? (
                        <a href={f.href} className="hover:text-jade-soft">
                          {f.value}
                        </a>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {skills.map((g) => (
                <div key={g.group}>
                  <p className="mb-3 text-sm font-semibold text-white">{g.group}</p>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-neutral-300 transition hover:border-jade/50 hover:text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
