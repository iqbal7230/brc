import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const auth = useAuth();
  const user = auth?.user;
  const logout = auth?.logout;
  const navigate = useNavigate();
  function onLogout() {
    if (logout) {
      logout();
      navigate("/login");
    }
  }
  

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-lg">
          ProjectsApp
        </Link>
        <div className="space-x-4 flex items-center">
          {user ? (
            <>
              {user.role === "admin" ? (
                <Link to="/admin" className="text-sm">Admin</Link>
              ) : (
                <Link to="/dashboard" className="text-sm">Dashboard</Link>
              )}
              <span className="text-sm text-gray-600">{user.name}</span>
              <button onClick={onLogout} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
