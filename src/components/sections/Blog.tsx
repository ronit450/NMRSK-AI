import { blogPosts } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";

export function Blog() {
  return (
    <Reveal className="mx-auto max-w-5xl px-6 py-20 md:px-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-4 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
            Insights
          </div>
          <h2 className="m-0 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
            From the lab.
          </h2>
        </div>
        <span className="cursor-pointer font-body text-sm font-medium text-cyan-500 transition-opacity hover:opacity-70">
          View all →
        </span>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <div
            key={post.title}
            className="overflow-hidden rounded-2xl border border-black/6 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.07)]"
          >
            <div className="flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-navy to-navy-2">
              <div className="font-heading text-7xl font-extrabold text-cyan-500/6">
                {post.icon}
              </div>
            </div>
            <div className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-lg bg-cyan-500/8 px-2 py-0.5 font-body text-[10px] font-medium text-cyan-500">
                  {post.tag}
                </span>
                <span className="font-body text-[11px] text-slate-400">{post.date}</span>
              </div>
              <h3 className="m-0 mb-2 font-heading text-[17px] font-bold leading-snug text-gray-900">
                {post.title}
              </h3>
              <p className="m-0 font-body text-[13px] leading-relaxed text-slate-500">
                {post.excerpt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
