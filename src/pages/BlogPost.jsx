import { Link, useParams, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { getPostBySlug, formatDate } from '../lib/posts.js';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <article>
      <Link to="/blog" className="back-link">&larr; Back to blog</Link>
      <h1>{post.title}</h1>
      <p className="muted post-date">{formatDate(post.pubDate)}</p>
      {post.tags.length > 0 && (
        <p className="tags">
          {post.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </p>
      )}
      <div className="post-content">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
