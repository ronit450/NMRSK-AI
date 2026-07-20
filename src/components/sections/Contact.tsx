"use client";

import { useState } from "react";
import { Mail, MapPin, Github, Linkedin, Twitter } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const inputClass =
  "rounded-[10px] border border-white/10 bg-white/4 px-5 py-4 font-body text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-white/30 focus-visible:border-cyan-400";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div id="contact" className="bg-navy px-6 py-24 md:px-10">
      <Reveal className="mx-auto max-w-4xl">
        <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-2">
          <div>
            <div className="mb-4 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
              Get Started
            </div>
            <h2 className="m-0 mb-4 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-white">
              Let&apos;s build your vision system.
            </h2>
            <p className="m-0 mb-8 font-body text-[15px] leading-relaxed text-white/35">
              Tell us about your use case. We&apos;ll respond within 24 hours with a technical
              assessment.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-cyan-500" aria-hidden="true" />
                <span className="font-body text-sm text-white/50">ronitkataria450@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-cyan-500" aria-hidden="true" />
                <span className="font-body text-sm text-white/50">
                  Remote-first · Global delivery
                </span>
              </div>
              <div className="mt-2 flex gap-3">
                {[
                  { icon: Github, label: "GitHub" },
                  { icon: Linkedin, label: "LinkedIn" },
                  { icon: Twitter, label: "Twitter" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-white/4 text-white/40 transition-colors duration-200 hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            className="flex flex-col gap-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <label htmlFor="name" className="sr-only">
                Your name
              </label>
              <input id="name" type="text" required placeholder="Your name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="Email address"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="company" className="sr-only">
                Company
              </label>
              <input id="company" type="text" placeholder="Company" className={inputClass} />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">
                Tell us about your use case
              </label>
              <textarea
                id="message"
                required
                rows={4}
                placeholder="Tell us about your use case..."
                className={`${inputClass} resize-y`}
              />
            </div>
            <button
              type="submit"
              className="rounded-[10px] bg-cyan-500 px-5 py-4 text-center font-heading text-[15px] font-semibold text-white transition-all duration-[250ms] hover:-translate-y-px hover:bg-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              {sent ? "Message sent — thank you!" : "Send Message"}
            </button>
          </form>
        </div>
      </Reveal>
    </div>
  );
}
