import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { posts } from '../api';
import { useAuth } from '../context/AuthContext';

export default function Write() {
  const { slug } = useParams();
  const isEdit = !!slug;
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    content: '',
    excerpt: '',
    cover_image: null,
    published: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    if (isEdit && slug && user) {
      posts.get(slug).then((p) => {
        if (p.author.id !== user.id) navigate('/');
        setForm({
          title: p.title,
          content: p.content,
          excerpt: p.excerpt || '',
          cover_image: null,
          published: p.published,
        });
      }).catch(() => navigate('/'));
    }
  }, [isEdit, slug, user, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFile = (e) => {
    setForm((f) => ({ ...f, cover_image: e.target.files[0] || null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        content: form.content,
        excerpt: form.excerpt,
        cover_image: form.cover_image,
        published: form.published,
      };
      if (isEdit) {
        await posts.update(slug, payload);
        setSuccess('Post updated! Redirecting to the live page…');
        setRedirecting(true);
        setTimeout(() => navigate(`/post/${slug}`), 1200);
      } else {
        const created = await posts.create(payload);
        setSuccess('Post published! Redirecting to preview…');
        setRedirecting(true);
        setTimeout(() => navigate(`/post/${created.slug}`), 1200);
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <main className="page write-page">
      <div className="write-container">
        <h1>{isEdit ? 'Edit post' : 'Create a new post'}</h1>
        <form onSubmit={handleSubmit}>
          {success && <div className="toast success-toast">{success}</div>}
          {error && <div className="error-msg">{error}</div>}
          <input
            name="title"
            type="text"
            placeholder="Post title"
            value={form.title}
            onChange={handleChange}
            required
          />
          <input
            name="excerpt"
            type="text"
            placeholder="Brief excerpt (optional)"
            value={form.excerpt}
            onChange={handleChange}
          />
          <label className="file-label">
            Cover image (optional)
            <input type="file" accept="image/*" onChange={handleFile} />
          </label>
          <textarea
            name="content"
            placeholder="Tell your story..."
            value={form.content}
            onChange={handleChange}
            required
            rows={20}
          />
          <label className="checkbox-label">
            <input
              name="published"
              type="checkbox"
              checked={form.published}
              onChange={handleChange}
            />
            Publish to the community
          </label>
          <button type="submit" className="btn-primary" disabled={loading || redirecting}>
            {loading ? 'Saving...' : isEdit ? 'Update' : 'Publish'}
          </button>
        </form>
      </div>
    </main>
  );
}
