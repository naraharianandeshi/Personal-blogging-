import { useState } from 'react';
import { contact as contactApi } from '../api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      if (!form.name || !form.email || !form.message) {
        setError('Please fill out all fields.');
        setLoading(false);
        return;
      }
      await contactApi.send(form);
      setSuccess('Message delivered! We will reply soon.');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      const detail = err.response?.data;
      if (detail?.email) {
        setError(detail.email[0]);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page contact-page">
      <section className="contact-hero">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Say hello 👋</h1>
          <p>
            Whether you want to pitch a story, collaborate on a feature, or share feedback, we’d love to hear from you.
            Fill out the form and we’ll respond within two business days.
          </p>
          <ul className="contact-details">
            <li><strong>Email:</strong> hello@blogspace.community</li>
            <li><strong>Social:</strong> @blogspace on all major platforms</li>
            <li><strong>Office hours:</strong> Mon–Fri · 9am–6pm UTC</li>
          </ul>
        </div>
        <div className="contact-card">
          <h3>Send a message</h3>
          <form onSubmit={handleSubmit}>
            {success && <div className="toast success-toast">{success}</div>}
            {error && <div className="error-msg">{error}</div>}
            <input
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="How can we help?"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn-primary btn-block" disabled={loading}>
              {loading ? 'Sending…' : 'Send message'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
