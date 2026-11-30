import { ArrowUp } from "lucide-react";
import { nav, profile } from "../data/profile";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="container-x py-16">
        <p className="font-display text-[13vw] font-semibold uppercase leading-none tracking-tighter text-white/[0.04] lg:text-[9rem]">
          Mohamud Said
        </p>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-neutral-400 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <SocialIcons />
          <a href="#home" className="btn-ghost !py-2.5" aria-label="Back to top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
        <p className="mt-10 text-sm text-neutral-500">
          © {new Date().getFullYear()} {profile.name} · {profile.companyRole}, {profile.company} · {profile.location}
        </p>
      </div>
    </footer>
  );
}
