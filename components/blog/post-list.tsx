import type { PostMeta } from "@/lib/posts/types";
import { PostCard } from "@/components/blog/post-card";
import { EmptyState } from "@/components/site/empty-state";

type PostListProps = {
  posts: PostMeta[];
  emptyText?: string;
};

// One card holding equal-height rows, separated by spacing alone; a row picks
// up a soft rounded tint under the pointer.
export function PostList({ posts, emptyText = "还没有文章。" }: PostListProps) {
  if (posts.length === 0) {
    return <EmptyState text={emptyText} />;
  }

  return (
    <ul className="card space-y-1 p-2 sm:p-3">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostCard post={post} />
        </li>
      ))}
    </ul>
  );
}
