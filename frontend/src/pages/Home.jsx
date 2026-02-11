import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../api';
import PostCard from '../components/PostCard';

export default function Home() {
  const [postsList, setPostsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    posts
      .list()
      .then(setPostsList)
      .catch(() => setPostsList([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page home-page">
      <section className="hero">
        <p className="eyebrow">Welcome to BlogSpace</p>
        <h1>Where curious technologists, travelers, and creatives share their craft.</h1>
        <p>Write and publish with a modern editor, build an audience, and discover people worth following.</p>
        <div className="hero-actions">
          <Link to="/register" className="btn-primary btn-lg">
            Start writing
          </Link>
          <Link to="/blog" className="btn-outline btn-lg">
            Explore the blog
          </Link>
        </div>
      </section>

      <section className="home-sections">
        <article>
          <h3>Meet the editor</h3>
          <p>Head to the About page to learn why BlogSpace was created and how we support independent voices.</p>
          <Link to="/about">About me →</Link>
        </article>
        <article>
          <h3>Browse the library</h3>
          <p>Read essays on geopolitics, math, travel, creativity, and more from contributors across the globe.</p>
          <Link to="/blog">View posts →</Link>
        </article>
        <article>
          <h3>Collaborate</h3>
          <p>Pitch a column, request a feature, or share an idea. Our contact form routes messages directly to the team.</p>
          <Link to="/contact">Contact us →</Link>
        </article>
      </section>

      <section className="posts-section">
        <h2>Latest from the community</h2>
        {loading ? (
          <div className="loading">Loading posts...</div>
        ) : postsList.length === 0 ? (
          <p className="empty-state">No posts yet. Be the first to publish!</p>
        ) : (
          <div className="posts-grid">
            {postsList.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
