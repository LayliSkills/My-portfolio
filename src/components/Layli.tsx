import { ArrowUpRight, BookOpen, Briefcase, Users } from "lucide-react";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

const pillars = [
  { icon: BookOpen, title: "Practical courses", text: "Programming, design and digital skills taught through real projects." },
  { icon: Users, title: "Community", text: "A growing network of learners, mentors and partners across Somalia." },
  { icon: Briefcase, title: "Career-ready", text: "Training shaped around what employers and the market actually need." },
];

export default function Layli() {
  return (
    <section id="layli" className="py-8 sm:py-12">
      <div className="container-x">
        <Reveal>
          <div className="grain relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-jade-deep via-ink-800 to-ink-900">
            <div className="pointer-events-none absolute -right-24 top-0 -z-10 h-96 w-96 rounded-full bg-jade/30 blur-[120px]" />
            <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:p-16">
              <div>
                <p className="eyebrow !text-jade-soft before:!bg-jade-soft">
                  {profile.companyRole}
                </p>
                <h2 className="h-section mt-4">Layli Skills</h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-300">
                  Layli Skills is a technology training company I founded to equip young people with modern, in-demand
                  skills, turning learners into confident developers, designers and digital professionals.
                </p>

                <div className="mt-10 grid gap-6 sm:grid-cols-3">
                  {pillars.map((p) => (
                    <div key={p.title}>
                      <p.icon size={22} className="text-jade-soft" />
                      <p className="mt-3 font-semibold text-white">{p.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-400">{p.text}</p>
                    </div>
                  ))}
                </div>

                <a href={`mailto:${profile.email}?subject=Layli%20Skills%20enquiry`} className="btn-light mt-10">
                  Partner with Layli Skills <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="relative mx-auto w-full max-w-sm">
                <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
                  <img
                    src="/images/layli.jpg"
                    alt="Mohamud Said wearing a Layli Skills t-shirt"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
