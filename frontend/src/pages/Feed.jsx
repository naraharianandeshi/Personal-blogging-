import { useState, useEffect } from 'react';
import { users } from '../api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    users
      .feed()
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <main className="page">
        <p>Please sign in to view your feed.</p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Following</h1>
      <p className="subtitle">Posts from people you follow</p>
      {loading ? (
        <div className="loading">Loading...</div>
      ) : posts.length === 0 ? (
        <p className="empty-state">Follow some creators to see their posts here.</p>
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
