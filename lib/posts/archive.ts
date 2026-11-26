import type { PostMeta } from "@/lib/posts/types";

export type PostYearGroup = {
  year: string;
  posts: PostMeta[];
};

// Keeps the incoming order (newest first) inside each year.
export function groupPostsByYear(posts: PostMeta[]): PostYearGroup[] {
  const groups: PostYearGroup[] = [];

  for (const post of posts) {
    const year = post.date.slice(0, 4);
    const current = groups[groups.length - 1];

    if (current && current.year === year) {
      current.posts.push(post);
    } else {
      groups.push({ year, posts: [post] });
    }
  }

  return groups;
}
