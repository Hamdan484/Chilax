import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { searchMovies } from "../services/api";
import { Navbar } from "../Components/Navbar";
import { MovieGrid } from "../Components/MovieGrid";
import { Footer } from "../Components/Footer";
import { LoadingSpinner } from "../Components/LoadingSpinner";
import { useMovieContext } from "../Context/MovieContext";
import { Search, X } from "lucide-react";

export const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchValue, setSearchValue] = useState(query);
  const { addRecentSearch } = useMovieContext();

  useEffect(() => {
    const performSearch = async () => {
      if (query.trim()) {
        setLoading(true);
        const data = await searchMovies(query);
        if (data?.results) {
          setResults(data.results.filter((m) => m.poster_path));
          addRecentSearch(query);
        }
        setLoading(false);
      }
    };

    performSearch();
  }, [query, addRecentSearch]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue)}`);
    }
  };

  const handleClearSearch = () => {
    setSearchValue("");
    navigate("/");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-950"
    >
      <Navbar />

      {/* Search Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <h1 className="text-4xl font-black text-white">Search Results</h1>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search movies..."
                  className="w-full bg-slate-800 border border-cyan-500/30 focus:border-cyan-500 text-white placeholder-slate-500 rounded-lg px-4 py-3 outline-none transition-all"
                />
                <AnimatePresence>
                  {searchValue && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      type="button"
                      onClick={() => setSearchValue("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      <X size={20} />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold px-6 py-3 rounded-lg flex items-center gap-2 transition-all"
              >
                <Search size={20} />
                Search
              </motion.button>

              {query && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={handleClearSearch}
                  className="bg-slate-700 hover:bg-slate-600 text-white font-bold px-6 py-3 rounded-lg transition-all"
                >
                  Clear
                </motion.button>
              )}
            </form>

            {/* Query Display */}
            {query && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-slate-300"
              >
                Showing results for{" "}
                <span className="text-cyan-400 font-semibold">"{query}"</span>
                {!loading && results.length > 0 && (
                  <span className="text-slate-400 ml-2">
                    ({results.length} results)
                  </span>
                )}
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Results */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {loading ? (
          <div className="flex justify-center items-center min-h-96">
            <LoadingSpinner />
          </div>
        ) : results.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <MovieGrid movies={results} />
          </motion.div>
        ) : query ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="space-y-4">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl"
              >
                🔍
              </motion.div>
              <h2 className="text-3xl font-black text-white">
                No Movies Found
              </h2>
              <p className="text-slate-300 text-lg">
                We couldn't find any movies matching "{query}"
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleClearSearch}
                className="mt-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold px-6 py-3 rounded-lg inline-block"
              >
                Try Another Search
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="space-y-4">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl"
              >
                🎬
              </motion.div>
              <h2 className="text-3xl font-black text-white">
                Start Searching
              </h2>
              <p className="text-slate-300 text-lg">
                Enter a movie title to find your favorite films
              </p>
            </div>
          </motion.div>
        )}
      </main>

      <Footer />
    </motion.div>
  );
};
