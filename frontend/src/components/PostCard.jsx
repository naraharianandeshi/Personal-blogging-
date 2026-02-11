import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const authorName = post.author?.first_name || post.author?.username;
  const avatar = post.author?.profile?.avatar
    ? `http://127.0.0.1:8000${post.author.profile.avatar}`
    : `https://ui-avatars.com/api/?name=${post.author?.username}&background=8b5cf6&color=fff&size=48`;

  return (
    <article className="post-card">
      <Link to={`/post/${post.slug}`} className="post-card-link">
        {post.cover_image && (
          <div className="post-card-cover">
            <img
              src={`http://127.0.0.1:8000${post.cover_image}`}
              alt=""
            />
          </div>
        )}
        <div className="post-card-body">
          <div className="post-card-meta">
            <img src={avatar} alt="" className="post-card-avatar" />
            <span>{authorName}</span>
            <span className="dot">·</span>
            <span>{formatDate(post.created_at)}</span>
            {post.read_time && (
              <>
                <span className="dot">·</span>
                <span>{post.read_time} min read</span>
              </>
            )}
          </div>
          <h2 className="post-card-title">{post.title}</h2>
          {post.excerpt && (
            <p className="post-card-excerpt">{post.excerpt}</p>
          )}
        </div>
      </Link>
    </article>
  );
}

function formatDate(s) {
  const d = new Date(s);
  const now = new Date();
  const diff = now - d;
  if (diff < 86400000) return 'Today';
  if (diff < 604800000) return `${Math.floor(diff / 86400000)} days ago`;
  return d.toLocaleDateString();
}
