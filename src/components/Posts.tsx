import type { Post } from "../types";

interface PostsProps {
  posts: Post[];
  loading: boolean;
}

const Posts = ({ posts, loading }: PostsProps) => {
  if (loading) {
    return <h2 className="posts-loading">Loading...</h2>; // Show text "Loading..." if loading not done.
  }

  /* Map through the posts received as props, and return them as a list */
  return (
    <ul className="posts-panel list-unstyled mb-4">
      {posts.map(post => (
        <li key={post.id} className="post-item">
          <span className="post-id" aria-hidden="true">
            {post.id}
          </span>
          <span className="post-title">{post.title}</span>
        </li>
      ))}
    </ul>
  );
};

export default Posts;
