"use client";

import { useState } from "react";
import PostCard, { type PostCardData } from "@/components/blog/PostCard";

type Props = { posts: PostCardData[]; categories: string[] };

/** Every post with category buttons above. Without scripts the full list is simply there. */
export default function PostList({ posts, categories }: Props) {
  const [category, setCategory] = useState<string | null>(null);
  const shown = category ? posts.filter((p) => p.category === category) : posts;

  return (
    <>
      {categories.length > 1 && (
        <div className="post-filter" role="group" aria-label="Filter posts by category">
          {[null, ...categories].map((c) => (
            <button key={c ?? "all"} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c ?? "All"}
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" role="status">
        {category ? `${shown.length} ${shown.length === 1 ? "post" : "posts"} in ${category}` : ""}
      </p>
      <ul className="posts">
        {shown.map((post, i) => (
          <li key={post.slug}>
            {/* The first row on a computer. */}
            <PostCard post={post} eager={i < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}
