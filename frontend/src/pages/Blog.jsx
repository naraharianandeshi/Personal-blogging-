import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import { posts } from '../api';

export default function Blog() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    posts
      .list()
      .then((data) => {
        setList(data);
        setError('');
      })
      .catch(() => setError('Unable to load posts right now.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page blog-page">
      <header>
        <p className="eyebrow">Latest posts</p>
        <h1>Dive into long-form essays, guides, and field notes.</h1>
        <p className="muted">
          Fresh perspectives from engineers, storytellers, travelers, and community favorites.
        </p>
      </header>

      {loading ? (
        <div className="loading">Loading posts...</div>
      ) : error ? (
        <div className="error-msg">{error}</div>
      ) : list.length === 0 ? (
        <p className="empty-state">No posts yet. Be the first to publish!</p>
      ) : (
        <div className="posts-grid">
          {list.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}
