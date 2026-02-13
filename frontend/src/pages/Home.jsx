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
    <main className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="relative px-6 pt-24 pb-32 text-center lg:pt-40 lg:px-8 bg-white overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Welcome to BlogSpace
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl mb-6">
            Where curious minds <span className="text-indigo-600">share & discover</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Write and publish with a modern editor, build an audience, and discover people worth following. Join a community of technologists, travelers, and creatives.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              to="/register"
              className="rounded-full bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all transform hover:scale-105 text-white"
            >
              <p className='text-white'>Start writing</p>
            </Link>
            <Link
              to="/blog"
              className="group text-sm font-semibold leading-6 text-gray-900 hover:text-indigo-600 transition-colors"
            >
              Explore the blog <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Everything you need to grow</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Powerful tools designed for modern writers and readers. Focus on what matters: your content.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="flex flex-col items-start">
                <div className="rounded-lg bg-white p-2 ring-1 ring-gray-900/10">
                   <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                </div>
                <dt className="mt-4 font-semibold text-gray-900">Modern Editor</dt>
                <dd className="mt-2 leading-7 text-gray-600">
                  A distraction-free writing experience with all the rich text features you need.
                </dd>
                <Link to="/write" className="mt-4 text-sm font-semibold leading-6 text-indigo-600 hover:text-indigo-500">
                  Try the editor <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="flex flex-col items-start">
                <div className="rounded-lg bg-white p-2 ring-1 ring-gray-900/10">
                  <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
                  </svg>
                </div>
                <dt className="mt-4 font-semibold text-gray-900">Global Audience</dt>
                <dd className="mt-2 leading-7 text-gray-600">
                  Reach readers across the globe. Our platform optimizes your content for discovery.
                </dd>
                <Link to="/about" className="mt-4 text-sm font-semibold leading-6 text-indigo-600 hover:text-indigo-500">
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="flex flex-col items-start">
                 <div className="rounded-lg bg-white p-2 ring-1 ring-gray-900/10">
                  <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <dt className="mt-4 font-semibold text-gray-900">Community Support</dt>
                <dd className="mt-2 leading-7 text-gray-600">
                  Connect with other writers, get feedback, and grow together in a supportive environment.
                </dd>
                <Link to="/contact" className="mt-4 text-sm font-semibold leading-6 text-indigo-600 hover:text-indigo-500">
                  Join us <span aria-hidden="true">→</span>
                </Link>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
             <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Latest from the community</h2>
             <p className="mt-4 text-lg text-gray-600">Fresh perspectives and stories added daily.</p>
          </div>
          
          {loading ? (
             <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
             </div>
          ) : postsList.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <p className="text-xl text-gray-600">No posts yet.</p>
              <Link to="/write" className="mt-4 inline-block text-indigo-600 font-semibold hover:underline">
                 Be the first to publish!
              </Link>
            </div>
          ) : (
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {postsList.slice(0, 3).map((post) => (
                 // Assuming PostCard will be updated or handles its own styling. 
                 // Wrapping it for now to ensure grid layout works.
                 <div key={post.id} className="flex flex-col items-start justify-between">
                    <PostCard post={post} />
                 </div>
              ))}
            </div>
          )}
          
          <div className="mt-16 text-center">
             <Link to="/blog" className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-indigo-600 shadow-sm ring-1 ring-inset ring-indigo-300 hover:bg-indigo-50">
                View all posts
             </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
