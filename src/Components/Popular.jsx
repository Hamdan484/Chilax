import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MovieGrid } from "./MovieGrid";
import { fetchPopularMovies } from "../services/api";

function Popular() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopular = async () => {
      try {
        const data = await fetchPopularMovies();
        if (data?.results) {
          setMovies(data.results);
        }
      } catch (error) {
        console.error("Failed to load popular movies", error);
      } finally {
        setLoading(false);
      }
    };

    loadPopular();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h1 className="text-4xl font-black text-white">Popular Movies</h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Browse the latest hits and all-time favorites.
          </p>
        </motion.div>

        <MovieGrid movies={movies} loading={loading} title="" />
      </main>
      <Footer />
    </div>
  );
}

export default Popular;
