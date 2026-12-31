import Link from "next/link";
import { BRAND } from "@/lib/site";
import SocialLinks from "@/components/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#1B1C1E]">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-5 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm text-white/50 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <img
            src="/Images/logo.webp"
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
            className="h-5 w-5 rounded-[4px] object-cover ring-1 ring-white/10"
          />
          <span className="font-display text-xs tracking-[0.2em] text-white/80">
            © {BRAND.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs tracking-[0.04em]">
          <SocialLinks variant="minimal" />
          <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
          <a
            href={`mailto:${BRAND.email}`}
            className="transition-colors duration-300 hover:text-[#FFE3A0]"
          >
            {BRAND.email}
          </a>
          <Link
            href="/#top"
            className="transition-colors duration-300 hover:text-white"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
