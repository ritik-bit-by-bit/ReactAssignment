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
    <header className="fixed top-0 left-0 right-0 z-[100] h-16 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1440px] mx-auto h-full px-9 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-baseline gap-1 no-underline select-none">
          <span className="text-[1.75rem] font-extrabold text-primary tracking-[-1px]">nag</span>
          <span className="text-[1.75rem] font-extrabold text-secondary tracking-[-1px]">Connect</span>
          <span className="text-[0.68rem] text-gray-400 border-l border-gray-200 pl-2 ml-1.5 leading-none">by Nagarro</span>
        </Link>

        {user && (
          <nav className="flex items-center gap-1.5">
            {/* Pill CTA button */}
            <Link
              to="/create"
              className="inline-flex items-center gap-1.5 px-[18px] py-2 rounded-full bg-primary text-white text-sm font-semibold no-underline transition-all shadow-primary hover:bg-primary-dark hover:-translate-y-px hover:shadow-primary-lg"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
              </svg>
              New Blog
            </Link>

            {/* Avatar chip */}
            <Link
              to="/profile"
              className="inline-flex items-center gap-2 py-[5px] pr-3 pl-[5px] rounded-[24px] border-[1.5px] border-gray-200 bg-white text-secondary text-sm font-medium no-underline transition-all cursor-pointer hover:border-primary hover:bg-primary-light hover:text-primary"
            >
              <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold overflow-hidden flex-shrink-0 border-2 border-primary-light">
                {user.profilePic ? (
                  <img src={user.profilePic} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{initial}</span>
                )}
              </div>
              <span className="max-w-[110px] overflow-hidden text-ellipsis whitespace-nowrap">{user.name}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{opacity:0.4}}>
                <path d="M7 10l5 5 5-5z"/>
              </svg>
            </Link>

            <button
              className="px-4 py-[7px] rounded-md border-[1.5px] border-gray-200 text-gray-500 text-sm font-medium transition-all hover:border-red-400 hover:text-red-500 hover:bg-red-50 cursor-pointer"
              onClick={handleLogout}
            >
              Logout
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
