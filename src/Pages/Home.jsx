import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "../Components/Navbar";
import { HeroSection } from "../Components/HeroSection";
import { MovieGrid } from "../Components/MovieGrid";
import { Footer } from "../Components/Footer";
import { fetchPopularMovies, fetchTrendingMovies } from "../services/api";

export const Home = () => {
  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [popularData, trendingData] = await Promise.all([
          fetchPopularMovies(),
          fetchTrendingMovies(),
        ]);

        if (popularData?.results) {
          setPopularMovies(popularData.results.slice(0, 12));
        }
        if (trendingData?.results) {
          setTrendingMovies(trendingData.results.slice(0, 12));
        }
      } catch (error) {
        console.error("Error loading home page data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-950"
    >
      <Navbar />
      <HeroSection />

      {/* Main Content */}
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Popular Movies */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <MovieGrid
            movies={popularMovies}
            loading={loading}
            title="🔥 Popular Movies"
          />
        </motion.div>

        {/* Trending Movies */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <MovieGrid
            movies={trendingMovies}
            loading={loading}
            title="⭐ Trending This Week"
          />
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-cyan-500/30 rounded-2xl p-12 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Discover Your Next Favorite Movie
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto text-left sm:text-center"
          >
            Explore thousands of movies, from timeless classics to the latest
            releases. Create your watchlist and never miss a great film.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-cyan-500 to-blue-500  text-white font-bold py-3 px-8 rounded-lg transition-all shadow-lg border mb-2"
          >
            <a href="/popular" className="text-white no-underline">
              Start Exploring
            </a>
          </motion.button>
        </motion.div>
      </main>

      <Footer />
    </motion.div>
  );
};
