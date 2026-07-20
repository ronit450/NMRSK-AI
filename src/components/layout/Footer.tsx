import Image from "next/image";
import { footerLinks } from "@/data/site-content";

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="mb-4 font-body text-[11px] font-semibold tracking-[1.5px] text-white/50 uppercase">
        {title}
      </div>
      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <span key={item} className="font-body text-[13px] text-white/25">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/6 bg-navy px-6 pt-12 pb-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <div className="mb-4 flex items-center gap-2.5">
              <Image src="/images/logo/icon-on-dark.png" alt="" width={235} height={296} className="h-7 w-auto" />
              <span className="font-heading text-base font-bold text-white">
                NMRSK <span className="font-normal opacity-40">AI</span>
              </span>
            </div>
            <p className="max-w-[280px] font-body text-[13px] leading-relaxed text-white/25">
              Production-grade computer vision systems that transform how organizations see,
              understand, and act.
            </p>
          </div>
          <FooterColumn title="Solutions" items={footerLinks.solutions} />
          <FooterColumn title="Company" items={footerLinks.company} />
          <FooterColumn title="Legal" items={footerLinks.legal} />
        </div>
        <div className="flex flex-col gap-2 border-t border-white/6 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-body text-xs text-white/20">
            © 2026 NMRSK AI. All rights reserved.
          </div>
          <div className="font-body text-xs text-white/15">Built with vision.</div>
        </div>
      </div>
    </footer>
  );
}
