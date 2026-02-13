import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const authorName = post.author?.first_name || post.author?.username;
  const avatar = post.author?.profile?.avatar
    ? (post.author.profile.avatar.startsWith('http') ? post.author.profile.avatar : `http://127.0.0.1:8000${post.author.profile.avatar}`)
    : `https://ui-avatars.com/api/?name=${post.author?.username}&background=random&color=fff&size=128`;

  const coverImage = post.cover_image 
    ? (post.cover_image.startsWith('http') ? post.cover_image : `http://127.0.0.1:8000${post.cover_image}`)
    : null;

  return (
    <article className="flex flex-col items-start justify-between bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 h-full">
      <Link to={`/post/${post.slug}`} className="w-full group">
        {coverImage && (
          <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-100">
            <img
              src={coverImage}
              alt={post.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-center gap-x-4 text-xs">
            <time dateTime={post.created_at} className="text-gray-500">
              {formatDate(post.created_at)}
            </time>
             {post.category && (
              <span className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">
                {post.category}
              </span>
            )}
          </div>
          <div className="group relative">
            <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-indigo-600 transition-colors">
              {post.title}
            </h3>
            <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
              {post.excerpt || "Click to read more about this topic..."}
            </p>
          </div>
        </div>
      </Link>
      <div className="relative mt-auto flex items-center gap-x-4 px-6 pb-6 w-full border-t border-gray-50 pt-4">
        <img src={avatar} alt="" className="h-10 w-10 rounded-full bg-gray-100 object-cover ring-2 ring-white" />
        <div className="text-sm leading-6">
          <p className="font-semibold text-gray-900">
            <Link to={`/profile/${post.author?.username}`}>
              <span className="absolute inset-0" />
              {authorName}
            </Link>
          </p>
          {post.author?.role && (
             <p className="text-gray-600">{post.author.role}</p>
          )}
        </div>
      </div>
    </article>
  );
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(date);
}
