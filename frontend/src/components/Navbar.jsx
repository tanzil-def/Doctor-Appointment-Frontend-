import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets_frontend/assets";
import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

const navLinks = [
  { title: "Home", path: "/" },
  { title: "All Doctors", path: "/doctors" },
  { title: "About", path: "/about" },
  { title: "Contact", path: "/contact" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { token, logout, user } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  const logoutFunc = () => {
    logout();                 // ✅ context logout
    setOpenDropdown(false);
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400 bg-white sticky top-0 z-50">
      <Link to="/">
        <img className="w-44 cursor-pointer" src={assets.logo} alt="" />
      </Link>

      <ul className="hidden md:flex items-start gap-5 font-medium uppercase">
        {navLinks.map((nav, index) => (
          <NavLink key={index} to={nav.path}>
            <li className="py-1">{nav.title}</li>
            <hr className="hidden border-none h-0.5 bg-primary w-3/5 m-auto" />
          </NavLink>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        {/* -------- Logged in user -------- */}
        {token ? (
          <div
            className="flex items-center gap-2 cursor-pointer relative"
            onClick={() => setOpenDropdown(!openDropdown)}
          >
            <img
              className="w-8 rounded-full"
              src={user?.image || assets.upload_area}
              alt="profile"
            />
            <img className="w-2.5" src={assets.dropdown_icon} alt="" />

            <div
              className={`${
                openDropdown ? "block" : "hidden"
              } absolute right-0 top-10 z-20`}
            >
              <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 text-gray-600">
                <p onClick={() => navigate("/profile")} className="cursor-pointer hover:text-black">
                  My Profile
                </p>
                <p onClick={() => navigate("/my-appointments")} className="cursor-pointer hover:text-black">
                  My Appointments
                </p>
                <p onClick={logoutFunc} className="cursor-pointer hover:text-black">
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block"
          >
            Login
          </button>
        )}

        {/* -------- Mobile menu -------- */}
        <img
          onClick={() => setShowMenu(true)}
          className="w-6 cursor-pointer md:hidden"
          src={assets.menu_icon}
          alt=""
        />

        <div
          className={`${showMenu ? "fixed w-full" : "h-0 w-0"}
          md:hidden right-0 top-0 bottom-0 z-20 bg-white transition-all`}
        >
          <div className="flex items-center justify-between px-5 py-6">
            <Link to="/" onClick={() => setShowMenu(false)}>
              <img className="w-36" src={assets.logo} />
            </Link>
            <img
              className="w-7 cursor-pointer"
              onClick={() => setShowMenu(false)}
              src={assets.cross_icon}
            />
          </div>

          <ul className="flex flex-col items-center gap-2 mt-5 text-lg font-medium">
            {navLinks.map((nav, index) => (
              <NavLink
                key={index}
                to={nav.path}
                onClick={() => setShowMenu(false)}
              >
                <p className="px-4 py-2">{nav.title}</p>
              </NavLink>
            ))}

            {!token && (
              <button
                onClick={() => {
                  setShowMenu(false);
                  navigate("/login");
                }}
                className="px-6 py-2 rounded bg-primary text-white"
              >
                Login
              </button>
            )}

            {token && (
              <button
                onClick={logoutFunc}
                className="px-6 py-2 rounded bg-red-500 text-white"
              >
                Logout
              </button>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
