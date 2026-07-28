import { Link } from 'react-router-dom';
import { getAllPosts, formatDate } from '../lib/posts.js';

export default function BlogList() {
  const posts = getAllPosts();

  return (
    <>
      <h1>Blog</h1>
      <p className="muted">Notes on software, mostly.</p>

      <ul className="post-list">
        {posts.map((post) => (
          <li className="post" key={post.slug}>
            <Link to={`/blog/${post.slug}`} className="post-title">{post.title}</Link>
            <p className="muted post-date">{formatDate(post.pubDate)}</p>
            <p>{post.description}</p>
          </li>
        ))}
      </ul>

      {posts.length === 0 && <p className="muted">No posts yet. Check back soon.</p>}
    </>
  );
}
