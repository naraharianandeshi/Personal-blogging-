import { useState, useEffect } from 'react';
import { users } from '../api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import { Link } from 'react-router-dom';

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
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Please sign in</h2>
          <p className="mt-2 text-gray-600">You need to be logged in to view your feed.</p>
          <Link to="/login" className="mt-6 inline-block rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 lg:grid-cols-3">
          {/* Main Feed Area */}
          <main className="lg:col-span-2">
            <div className="mb-8 flex items-center justify-between">
               <h1 className="text-3xl font-bold tracking-tight text-gray-900">Your Feed</h1>
               <div className="flex space-x-2">
                  <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">Latest</span>
                  <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10 cursor-pointer hover:bg-gray-100">Top</span>
               </div>
            </div>

            {loading ? (
               <div className="space-y-6">
                 {[...Array(3)].map((_, i) => (
                   <div key={i} className="animate-pulse flex flex-col space-y-4 rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                     <div className="h-48 bg-gray-200 rounded-xl w-full"></div>
                     <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                     <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                   </div>
                 ))}
               </div>
            ) : posts.length === 0 ? (
              <div className="rounded-2xl bg-white p-12 text-center shadow-sm border border-gray-100">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path VectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <h3 className="mt-2 text-sm font-semibold text-gray-900">No posts just yet</h3>
                <p className="mt-1 text-sm text-gray-500">Starts following people to see their posts here.</p>
                <div className="mt-6">
                  <Link
                    to="/blog"
                    className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Discover People
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </main>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Profile Summary Card */}
               <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-900/5">
                <div className="h-32 bg-indigo-600"></div>
                <div className="relative -mt-16 px-6 pb-6">
                   <div className="flex justify-center">
                     <img 
                        src={`https://ui-avatars.com/api/?name=${user.username}&background=random&color=fff&size=128`} 
                        alt={user.username} 
                        className="h-24 w-24 rounded-full border-4 border-white shadow-md bg-white"
                      />
                   </div>
                   <div className="mt-4 text-center">
                      <h3 className="text-lg font-semibold leading-6 text-gray-900">{user.first_name ? `${user.first_name} ${user.last_name}` : user.username}</h3>
                      <p className="text-sm text-gray-500">@{user.username}</p>
                   </div>
                   <div className="mt-6 flex justify-around border-t border-gray-100 pt-6">
                      <div className="text-center">
                         <span className="block text-lg font-bold text-gray-900">0</span>
                         <span className="text-xs text-gray-500 uppercase tracking-wide">Posts</span>
                      </div>
                      <div className="text-center">
                         <span className="block text-lg font-bold text-gray-900">0</span>
                         <span className="text-xs text-gray-500 uppercase tracking-wide">Following</span>
                      </div>
                      <div className="text-center">
                         <span className="block text-lg font-bold text-gray-900">0</span>
                         <span className="text-xs text-gray-500 uppercase tracking-wide">Followers</span>
                      </div>
                   </div>
                   <div className="mt-6">
                      <Link to={`/profile/${user.username}`} className="block w-full rounded-md bg-white px-3 py-2 text-center text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                         View Profile
                      </Link>
                   </div>
                </div>
              </div>

              {/* Suggestions / Trending (Placeholder) */}
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <h3 className="text-base font-semibold leading-6 text-gray-900">Recommended for you</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {[1, 2, 3].map((i) => (
                    <li key={i} className="flex items-center gap-x-4">
                       <div className="h-10 w-10 rounded-full bg-gray-100 flex-shrink-0"></div>
                       <div className="min-w-0">
                          <p className="text-sm font-semibold leading-6 text-gray-900">Writer {i}</p>
                          <p className="truncate text-xs text-gray-500">Writes about Technology</p>
                       </div>
                       <button className="ml-auto rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-indigo-600 shadow-sm ring-1 ring-inset ring-indigo-300 hover:bg-indigo-50">
                         Follow
                       </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
