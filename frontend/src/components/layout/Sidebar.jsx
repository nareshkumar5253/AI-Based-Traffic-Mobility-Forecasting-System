import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaChartLine,
  FaUpload,
  FaRobot,
  FaRoad,
  FaExclamationTriangle,
  FaMapMarkedAlt,
  FaFileAlt,
  FaUserCircle,
  FaBell,
  FaSearch,
  FaChevronDown,
  FaSignOutAlt,
  FaUser,
  FaCog,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const menu = [
  { name: "Dashboard", path: "/", icon: <FaChartLine /> },
  { name: "Upload", path: "/upload", icon: <FaUpload /> },
  { name: "Forecast", path: "/forecast", icon: <FaRobot /> },
  { name: "Congestion", path: "/congestion", icon: <FaRoad /> },
  { name: "Alerts", path: "/alerts", icon: <FaExclamationTriangle /> },
  { name: "Recommendations", path: "/recommendations", icon: <FaMapMarkedAlt /> },
  
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const logout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow">

      {/* ===================== TOP BAR ===================== */}

      <div className="flex items-center justify-between h-20 px-8 lg:px-12">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-4"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white text-2xl shadow-lg">
            🚦
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Traffic AI
            </h1>

            <p className="text-sm text-gray-500">
              Mobility Forecasting Platform
            </p>
          </div>
        </Link>

        {/* Search */}

        <div className="hidden xl:flex items-center w-[420px] h-12 bg-gray-100 rounded-xl px-4">

          <FaSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="ml-3 bg-transparent outline-none w-full"
          />

        </div>

        {/* Right */}

        <div className="flex items-center gap-4">

          <button className="relative w-11 h-11 rounded-xl bg-gray-100 hover:bg-gray-200">

            <FaBell className="absolute inset-0 m-auto text-gray-700" />

            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>

          </button>

          <div
            className="relative"
            ref={profileRef}
          >

            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-2 hover:bg-gray-200"
            >

              <FaUserCircle className="text-5xl text-blue-600" />

              <div className="hidden md:block text-left">

                <h3 className="font-semibold">
                  Naresh
                </h3>

                <p className="text-xs text-gray-500">
                  Administrator
                </p>

              </div>

              <FaChevronDown />

            </button>
                        {/* ================= Profile Dropdown ================= */}

            {open && (
              <div className="absolute right-0 mt-4 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">

                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-5 text-white">

                  <div className="flex items-center gap-4">

                    <FaUserCircle className="text-6xl" />

                    <div>

                      <h2 className="text-lg font-bold">
                        Naresh
                      </h2>

                      <p className="text-sm opacity-90">
                        AI Traffic Administrator
                      </p>

                    </div>

                  </div>

                </div>

                {/* Menu */}

                <div className="py-2">

                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-gray-100 transition"
                  >

                    <FaUser className="text-blue-600" />

                    <div>

                      <p className="font-medium">
                        My Profile
                      </p>

                      <p className="text-xs text-gray-500">
                        View your account
                      </p>

                    </div>

                  </Link>

                  <Link
                    to="/settings"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-gray-100 transition"
                  >

                    <FaCog className="text-gray-600" />

                    <div>

                      <p className="font-medium">
                        Settings
                      </p>

                      <p className="text-xs text-gray-500">
                        Application preferences
                      </p>

                    </div>

                  </Link>

                  <div className="border-t my-2"></div>

                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-4 px-6 py-4 text-red-600 hover:bg-red-50 transition"
                  >

                    <FaSignOutAlt />

                    <div className="text-left">

                      <p className="font-medium">
                        Logout
                      </p>

                      <p className="text-xs text-red-400">
                        Sign out of your account
                      </p>

                    </div>

                  </button>

                </div>

              </div>
            )}

          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200"
          >

            {mobileOpen ? <FaTimes /> : <FaBars />}

          </button>

        </div>

      </div>

      {/* ================= Navigation ================= */}

      <div className="hidden xl:block border-t border-gray-200 bg-gray-50">

        <nav className="flex justify-center items-center gap-3 py-3">

          {menu.map((item) => (

            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300

              ${
                location.pathname === item.path
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-white hover:text-blue-600"
              }`}
            >

              {item.icon}

              {item.name}

            </Link>

          ))}

        </nav>

      </div>
            {/* ================= Mobile Navigation ================= */}

      {mobileOpen && (
        <div className="xl:hidden border-t bg-white shadow-lg">

          <nav className="flex flex-col py-3">

            {menu.map((item) => (

              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-4 px-6 py-4 transition

                ${
                  location.pathname === item.path
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >

                <span className="text-lg">
                  {item.icon}
                </span>

                <span className="font-medium">
                  {item.name}
                </span>

              </Link>

            ))}

            <div className="border-t my-3"></div>

            <Link
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-4 px-6 py-4 hover:bg-gray-100"
            >
              <FaUser />
              My Profile
            </Link>

            <Link
              to="/settings"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-4 px-6 py-4 hover:bg-gray-100"
            >
              <FaCog />
              Settings
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-4 px-6 py-4 text-red-600 hover:bg-red-50"
            >
              <FaSignOutAlt />
              Logout
            </button>

          </nav>

        </div>
      )}

    </header>
  );
}