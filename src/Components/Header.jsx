import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import userIcon from "../assets/user.png";
import { FiSearch } from "react-icons/fi";
import { navigation } from "../Constants/navigation";

const Header = () => {
  const location = useLocation();
  const removeSpace = location?.search?.slice(3)?.split("%20")?.join(" ");
  const [searchInput, setSearchInput] = useState(removeSpace || "");
  const navigate = useNavigate();

  // ✅ Handle submit (Enter / button click)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/search?q=${searchInput.trim()}`);
    }
  };

  // ✅ Handle realtime search with debounce
  useEffect(() => {
    if (!searchInput) return;

    const delayDebounce = setTimeout(() => {
      navigate(`/search?q=${searchInput.trim()}`);
    }, 500); // waits 500ms after user stops typing

    return () => clearTimeout(delayDebounce);
  }, [searchInput, navigate]);

  return (
    <header className="fixed top-0 w-full h-16 bg-[#121212] bg-opacity-50 z-40">
      <div className="lg:mx-20 px-2 flex items-center h-full">
        <Link to="/">
          <img src={logo} alt="logo" width={120} />
        </Link>

        {/* Navigation links */}
        <nav className="hidden lg:flex items-center gap-2 ml-5">
          {navigation.map((nav, index) => (
            <div key={index}>
              <NavLink
                to={nav.href}
                className={({ isActive }) =>
                  `px-2 hover:text-neutral-100 ${
                    isActive && "text-neutral-100"
                  }`
                }
              >
                {nav.label}
              </NavLink>
            </div>
          ))}
        </nav>

        {/* Search + User */}
        <div className="ml-auto flex items-center gap-10">
          <form className="flex items-center gap-2" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search here..."
              className="bg-transparent px-4 w-96 py-1 hidden lg:block outline-none border-b-2 border-transparent hover:border-blue-500 focus:border-blue-500 transition-all duration-300"
              onChange={(e) => setSearchInput(e.target.value)}
              value={searchInput}
            />
            <button
              type="submit"
              className="text-2xl hidden lg:block text-white"
            >
              <FiSearch />
            </button>
          </form>

          <div className="w-10 h-10 hover:-translate-y-3 transition-all duration-300 cursor-pointer">
            <img
              src={userIcon}
              alt="userIcon"
              className="w-full h-full rounded-full overflow-hidden"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
