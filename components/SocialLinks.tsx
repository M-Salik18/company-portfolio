import { BRAND, SOCIAL_LINKS } from "@/lib/site";

type SocialName = (typeof SOCIAL_LINKS)[number]["name"];

function SocialLogo({ name }: { name: SocialName }) {
  switch (name) {
    case "Instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.87.24-1.46 1.5-1.46h1.6V4.16c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.16H7.8v3h2.56V21h3.14z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
  }
}

export default function SocialLinks({
  variant = "pill",
}: {
  variant?: "pill" | "minimal";
}) {
  return (
    <div className="flex items-center gap-2.5">
      {SOCIAL_LINKS.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label={`${BRAND.name} on ${social.name}`}
          title={social.name}
          className={
            variant === "pill"
              ? "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#1B1C1E]/75 text-white/70 transition-all duration-300 hover:border-[#F5C64F]/45 hover:text-[#FFE3A0]"
              : "inline-flex h-8 w-8 items-center justify-center rounded-full text-white/55 transition-colors duration-300 hover:bg-white/[0.05] hover:text-[#FFE3A0]"
          }
        >
          <SocialLogo name={social.name} />
        </a>
      ))}
    </div>
  );
}
