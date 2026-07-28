import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="muted">The page you're looking for doesn't exist.</p>
      <p><Link to="/">Back to home</Link></p>
    </>
  );
}
