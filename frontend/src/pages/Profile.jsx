import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { users } from '../api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [profilePosts, setProfilePosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const isOwnProfile = user?.username === username;

  useEffect(() => {
    Promise.all([
      users.profile(username),
      users.posts(username),
    ])
      .then(([p, posts]) => {
        setProfile(p);
        setProfilePosts(posts);
      })
      .catch(() => setProfile(null))
      .finally(() => setLoading(false));
  }, [username]);

  const handleFollow = async () => {
    if (!user) return;
    try {
      const { following } = await users.follow(profile.id);
      setProfile((p) => ({ ...p, is_following: following }));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <main className="page"><div className="loading">Loading...</div></main>;
  if (!profile) return <main className="page"><p>User not found.</p></main>;

  const avatar = profile.profile?.avatar
    ? `http://127.0.0.1:8000${profile.profile.avatar}`
    : `https://ui-avatars.com/api/?name=${profile.username}&background=8b5cf6&color=fff&size=120`;

  return (
    <main className="page profile-page">
      <header className="profile-header">
        <img src={avatar} alt="" className="profile-avatar" />
        <div className="profile-info">
          <h1>{profile.first_name || profile.username}</h1>
          <p className="username">@{profile.username}</p>
          {profile.profile?.bio && <p className="bio">{profile.profile.bio}</p>}
          <div className="profile-stats">
            <span>{profile.post_count || 0} posts</span>
            <span>{profile.profile?.follower_count || 0} followers</span>
            <span>{profile.profile?.following_count || 0} following</span>
          </div>
          {user && !isOwnProfile && (
            <button
              onClick={handleFollow}
              className={`btn-primary ${profile.is_following ? 'btn-outline' : ''}`}
            >
              {profile.is_following ? 'Following' : 'Follow'}
            </button>
          )}
          {isOwnProfile && (
            <Link to="/write" className="btn-primary">Write a post</Link>
          )}
        </div>
      </header>

      <section className="profile-posts">
        <h2>Posts</h2>
        {profilePosts.length === 0 ? (
          <p className="empty-state">No posts yet.</p>
        ) : (
          <div className="posts-grid">
            {profilePosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
