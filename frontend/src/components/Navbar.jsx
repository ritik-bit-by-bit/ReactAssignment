import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearUser } from '../store/userSlice';

export default function Navbar() {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(clearUser());
    navigate('/');
  };

  const initial = user?.name?.charAt(0).toUpperCase() || '?';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <Link to="/" className="navbar-brand">
          <span className="brand-nag">nag</span>
          <span className="brand-connect">Connect</span>
          <span className="brand-tagline">by Nagarro</span>
        </Link>

        {user && (
          <nav className="navbar-nav">
            {/* Pill CTA button */}
            <Link to="/create" className="nav-new-blog">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
              </svg>
              New Blog
            </Link>

            {/* Avatar chip */}
            <Link to="/profile" className="nav-profile-chip">
              <div className="nav-avatar">
                {user.profilePic ? (
                  <img src={user.profilePic} alt={user.name} />
                ) : (
                  <span>{initial}</span>
                )}
              </div>
              <span className="nav-profile-name">{user.name}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{opacity:0.4}}>
                <path d="M7 10l5 5 5-5z"/>
              </svg>
            </Link>

            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
