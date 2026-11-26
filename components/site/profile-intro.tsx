import Link from "next/link";
import Image from "next/image";
import { profile } from "@/lib/site/content";

// The home page profile block. Currently not rendered (hidden on request);
// put <ProfileIntro /> back at the top of app/page.tsx to show it again.
export function ProfileIntro() {
  return (
    <header className="space-y-7">
      <div className="flex items-center gap-5 sm:gap-6">
        <Image
          alt={profile.avatarAlt}
          className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-20 sm:w-20"
          height={80}
          priority
          src={profile.avatar}
          width={80}
        />
        <div className="space-y-1">
          <h1 className="text-[28px] font-bold leading-tight tracking-[0.04em] text-[color:var(--text)] sm:text-[32px]">{profile.name}</h1>
          <p className="text-[15px] text-[color:var(--muted)] sm:text-base">{profile.tagline}</p>
        </div>
      </div>

      <div className="max-w-2xl space-y-3 text-base leading-8 text-[color:var(--text)] sm:text-[17px]">
        <p>{profile.bio}</p>
        <p className="text-[color:var(--muted)]">{profile.details}</p>
      </div>

      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        {profile.cta.map((action) => (
          <li key={action.id}>
            <Link className="brand-button" href={action.href}>
              {action.label}
            </Link>
          </li>
        ))}
        {profile.contacts.map((contact) => {
          const isExternal = /^https?:\/\//.test(contact.href);
          return (
            <li key={contact.id}>
              <a
                className="quiet-link"
                href={contact.href}
                rel={isExternal ? "noreferrer noopener" : undefined}
                target={isExternal ? "_blank" : undefined}
              >
                {contact.label}
              </a>
            </li>
          );
        })}
      </ul>
    </header>
  );
}
