import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          BlogSpace
        </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/feed">Following</Link>
              <Link to="/saved">Saved</Link>
              <Link to="/write">Write</Link>
              <Link to={`/profile/${user.username}`} className="avatar-link">
                <img
                  src={user.profile?.avatar ? `http://127.0.0.1:8000${user.profile.avatar}` : `https://ui-avatars.com/api/?name=${user.username}&background=6366f1&color=fff`}
                  alt={user.username}
                  className="nav-avatar"
                />
              </Link>
              <button onClick={handleLogout} className="btn-logout">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Sign in</Link>
              <Link to="/register" className="btn-primary">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
