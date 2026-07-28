import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

const navLinks = [
  { to: "/home", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("skymart_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("skymart_user");
    setUser(null);
    setDropdownOpen(false);
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `relative font-medium transition-colors duration-200 ${
      isActive ? "text-violet-400" : "text-gray-300 hover:text-white"
    } after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-violet-500 after:transition-all after:duration-300 ${
      isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`;

  return (
    <nav className="bg-black/90 backdrop-blur-md text-white sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/home" className="flex items-center gap-2 shrink-0">
          <FaShoppingBag className="text-violet-500 text-2xl" />
          <span className="text-2xl md:text-3xl font-bold tracking-tight">
            Sky<span className="text-violet-500">Mart</span>
          </span>
        </NavLink>
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full pl-2 pr-4 py-1.5 transition-colors"
              >
                <FaUserCircle className="text-violet-400 text-2xl" />
                <span className="text-sm text-gray-200 max-w-[140px] truncate">
                  {user.name || user.email}
                </span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-white/10 rounded-xl shadow-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-xs text-gray-400">Signed in as</p>
                    <p className="text-sm text-white truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-400 hover:bg-white/5 transition-colors"
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <NavLink
                to="/login"
                className="text-gray-300 hover:text-white font-medium transition-colors"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-lg font-medium transition-colors"
              >
                Register
              </NavLink>
            </div>
          )}
        </div>
        <button
          className="md:hidden text-2xl text-gray-200"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-black/95 border-t border-white/10 px-6 py-5 flex flex-col gap-5">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `font-medium ${isActive ? "text-violet-400" : "text-gray-300"}`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div className="border-t border-white/10 pt-4">
            {user ? (
              <>
                <div className="flex items-center gap-2 mb-4">
                  <FaUserCircle className="text-violet-400 text-2xl" />
                  <span className="text-sm text-gray-200 truncate">
                    {user.email}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400 font-medium"
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-3">
                <NavLink
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 font-medium"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="bg-violet-600 text-center px-5 py-2 rounded-lg font-medium"
                >
                  Register
                </NavLink>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
