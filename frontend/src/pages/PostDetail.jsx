import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { posts, users } from '../api';
import { useAuth } from '../context/AuthContext';

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAuthor = user && post && user.id === post.author.id;

  useEffect(() => {
    posts
      .get(slug)
      .then(setPost)
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleSave = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const { saved } = await posts.save(slug);
      setPost((p) => ({ ...p, is_saved: saved }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleFollow = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const { following } = await users.follow(post.author.id);
      setPost((p) => ({ ...p, is_following_author: following }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = () => {
    navigate(`/write/${slug}`);
  };

  const handleDelete = async () => {
    if (!isAuthor) return;
    const confirmDelete = window.confirm('Delete this post? This cannot be undone.');
    if (!confirmDelete) return;
    try {
      await posts.delete(slug);
      navigate('/blog', { replace: true });
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <main className="page"><div className="loading">Loading...</div></main>;
  if (!post) return <main className="page"><p>Post not found.</p></main>;

  const authorName = post.author?.first_name || post.author?.username;
  const avatar = post.author?.profile?.avatar
    ? (post.author.profile.avatar.startsWith('http') ? post.author.profile.avatar : `http://127.0.0.1:8000${post.author.profile.avatar}`)
    : `https://ui-avatars.com/api/?name=${post.author?.username}&background=8b5cf6&color=fff&size=96`;

  return (
    <main className="page post-detail-page">
      <article className="post-article">
        <header className="post-header">
          <h1>{post.title}</h1>
          <div className="post-meta">
            <Link to={`/profile/${post.author.username}`} className="author-block">
              <img src={avatar} alt="" />
              <div>
                <strong>{authorName}</strong>
                <span>{formatDate(post.created_at)} · {post.read_time} min read</span>
              </div>
            </Link>
            {user && (
              <div className="post-actions">
                {isAuthor ? (
                  <>
                    <button onClick={handleEdit} className="btn-outline">
                      Edit
                    </button>
                    <button onClick={handleDelete} className="btn-outline danger">
                      Delete
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleFollow}
                      className={`btn-outline ${post.is_following_author ? 'active' : ''}`}
                    >
                      {post.is_following_author ? 'Following' : 'Follow'}
                    </button>
                    <button
                      onClick={handleSave}
                      className={`btn-outline ${post.is_saved ? 'active' : ''}`}
                    >
                      {post.is_saved ? 'Saved' : 'Save'}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </header>
        {post.cover_image && (
          <div className="post-cover">
            <img src={post.cover_image.startsWith('http') ? post.cover_image : `http://127.0.0.1:8000${post.cover_image}`} alt="" />
          </div>
        )}
        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }}
        />
      </article>
    </main>
  );
}

function formatDate(s) {
  return new Date(s).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
