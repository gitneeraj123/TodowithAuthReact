import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';   // ← correct import

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-xl font-bold tracking-tight">✅ TodoApp</Link>
      {user && (
        <div className="flex items-center gap-4">
          <span className="text-sm opacity-80">👋 {user.name}</span>
          <button
            onClick={handleLogout}
            className="bg-white text-indigo-600 px-3 py-1 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}