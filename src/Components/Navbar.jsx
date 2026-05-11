import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Menu, X, Heart, Bookmark } from "lucide-react";
import { useMovieContext } from "../Context/MovieContext";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();
  const { favorites, watchlist } = useMovieContext();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue)}`);
      setSearchValue("");
      setIsOpen(false);
    }
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Popular", path: "/popular" },
    { label: "Trending", path: "/trending" },
    { label: "Favorites", path: "/favorites" },
    { label: "Watchlist", path: "/watchlist" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-gradient-to-b from-slate-950 via-slate-900 to-transparent backdrop-blur-md border-b border-cyan-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-slate-900 px-3 py-2 rounded-lg">
                <span className="text-xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  FlixHub
                </span>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium"
                >
                  {item.label}
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Search Bar */}
          <motion.form
            onSubmit={handleSearch}
            className="hidden lg:flex items-center gap-2 bg-slate-800/50 rounded-full px-4 py-2 border border-cyan-500/30 focus-within:border-cyan-500/60 transition-all"
          >
            <input
              type="text"
              placeholder="Search movies..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="bg-transparent text-slate-300 placeholder-slate-500 outline-none w-40 text-sm"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <Search size={18} />
            </motion.button>
          </motion.form>

          {/* Desktop Icons */}
          <div className="hidden sm:flex items-center gap-4">
            <Link to="/favorites" className="relative">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-slate-400 hover:text-red-500 transition-colors"
              >
                <Heart size={20} />
              </motion.div>
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-2 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white px-1">
                  {favorites.length}
                </span>
              )}
            </Link>
            <Link to="/watchlist" className="relative">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-slate-400 hover:text-amber-500 transition-colors"
              >
                <Bookmark size={20} />
              </motion.div>
              {watchlist.length > 0 && (
                <span className="absolute -top-2 -right-2 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-slate-950 px-1">
                  {watchlist.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? "auto" : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="flex flex-col gap-3 py-4 border-t border-cyan-500/20">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
              >
                <motion.div className="text-slate-300 hover:text-cyan-400 transition-colors py-2">
                  {item.label}
                </motion.div>
              </Link>
            ))}
            <form onSubmit={handleSearch} className="flex gap-2 mt-4">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="flex-1 bg-slate-800/50 text-slate-300 placeholder-slate-500 rounded-full px-4 py-2 border border-cyan-500/30 outline-none text-sm"
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full px-4 py-2"
              >
                <Search size={18} />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};
