import { useState, useEffect } from 'react';
import { users } from '../api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

export default function Saved() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    users
      .savedPosts()
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <main className="page">
        <p>Please sign in to view saved posts.</p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Saved posts</h1>
      {loading ? (
        <div className="loading">Loading...</div>
      ) : posts.length === 0 ? (
        <p className="empty-state">You haven't saved any posts yet.</p>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}
