import Image from "next/image";
import type { FriendLink } from "@/lib/site/types";
import { EmptyState } from "@/components/site/empty-state";

type FriendsGridProps = {
  friends: FriendLink[];
  emptyText: string;
};

export function FriendsGrid({ friends, emptyText }: FriendsGridProps) {
  if (friends.length === 0) {
    return <EmptyState text={emptyText} />;
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {friends.map((friend) => (
        <li key={friend.id}>
          <a
            className="card card-hover group flex h-full gap-4 p-5 no-underline"
            href={friend.url}
            rel="noreferrer noopener"
            target="_blank"
          >
            {friend.avatar ? (
              <Image
                alt={`${friend.name} avatar`}
                className="h-10 w-10 shrink-0 rounded-full object-cover"
                height={40}
                src={friend.avatar}
                unoptimized
                width={40}
              />
            ) : (
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--accent-soft)] text-[15px] text-[color:var(--accent)]">
                {friend.name.slice(0, 1)}
              </span>
            )}
            <div className="min-w-0">
              <h2 className="text-[17px] font-semibold leading-snug text-[color:var(--text)] transition-colors group-hover:text-[color:var(--accent)]">{friend.name}</h2>
              <p className="mt-1 text-sm leading-6 text-[color:var(--muted)]">{friend.description}</p>
              {friend.tags && friend.tags.length > 0 ? (
                <p className="mt-2 text-xs text-[color:var(--muted)] opacity-80">{friend.tags.map((tag) => `#${tag}`).join("  ")}</p>
              ) : null}
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
