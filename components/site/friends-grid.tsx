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
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {friends.map((friend) => (
        <li key={friend.id} className="rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/95">
          <div className="mb-3 flex items-center gap-3">
            {friend.avatar ? (
              <Image
                alt={`${friend.name} avatar`}
                className="h-10 w-10 rounded-full border border-slate-200 object-cover dark:border-slate-700"
                height={40}
                src={friend.avatar}
                unoptimized
                width={40}
              />
            ) : (
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-slate-100 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                {friend.name.slice(0, 1)}
              </span>
            )}
            <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">{friend.name}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{friend.description}</p>
          {friend.tags && friend.tags.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {friend.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-slate-300 bg-slate-50 px-2.5 py-0.5 text-xs dark:border-slate-700 dark:bg-slate-900">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
          <a
            className="mt-4 inline-flex text-sm font-medium no-underline hover:underline"
            href={friend.url}
            rel="noreferrer noopener"
            target="_blank"
          >
            访问站点
          </a>
        </li>
      ))}
    </ul>
  );
}
