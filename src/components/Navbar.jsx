import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return null;

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Freelance Platform</Link>
        <div className="space-x-4">
          <Link to="/projects" className="hover:underline">Projects</Link>
          <Link to="/chat/general" className="hover:underline">Messages</Link>
          <Link to="/profile" className="hover:underline">Profile</Link>
          {user && user.is_staff && <Link to="/admin" className="hover:underline">Admin</Link>}
          {user ? (
            <button onClick={handleLogout} className="hover:underline">Logout</button>
          ) : (
            <Link to="/login" className="hover:underline">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

