import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  // No backend needed: opens the visitor's email app with the message pre-filled.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const channels = [
    { icon: Mail, label: "Email me", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Call / WhatsApp", value: profile.phoneDisplay, href: `tel:${profile.phone}` },
    { icon: MapPin, label: "Visit", value: profile.location },
  ];

  const field =
    "w-full rounded-xl border border-white/10 bg-ink px-4 py-3.5 text-white placeholder:text-neutral-500 transition focus:border-jade focus:outline-none focus:ring-0";

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h2 className="h-section mt-4">
              Let&apos;s build
              <br />
              something
            </h2>
            <p className="mt-6 max-w-md text-neutral-400">
              A project, a speaking invitation, a training partnership or just a question. My inbox is open.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-3">
              {channels.map((c) => {
                const inner = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-ink">
                      <c.icon size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-neutral-500">{c.label}</span>
                      <span className="block truncate text-white">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className="card flex items-center gap-4 p-4 transition hover:border-jade/40">
                        {inner}
                      </a>
                    ) : (
                      <div className="card flex items-center gap-4 p-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form onSubmit={onSubmit} className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-10">
            <label className="grid gap-2 text-sm text-neutral-300">
              Your name
              <input required className={field} placeholder="Full name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="grid gap-2 text-sm text-neutral-300">
              Your email
              <input required type="email" className={field} placeholder="you@example.com" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className="grid gap-2 text-sm text-neutral-300 sm:col-span-2">
              Subject
              <input className={field} placeholder="What's this about?" value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </label>
            <label className="grid gap-2 text-sm text-neutral-300 sm:col-span-2">
              Message
              <textarea required rows={6} className={`${field} resize-none`} placeholder="Tell me a little about it…"
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <button type="submit" className="btn-light justify-center sm:col-span-2">
              Send Message <Send size={16} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
