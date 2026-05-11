import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Bookmark, ChevronLeft, ChevronRight } from "lucide-react";
import { fetchTrendingMovies } from "../services/api";
import { getImageUrl } from "../services/api";

import LoadingSpinner from "../Components/LoadingSpinner";
import { Link } from "react-router-dom";
import {useMovieContext} from "../Context/MovieContext";

export const HeroSection = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { addToWatchlist, isInWatchlist } = useMovieContext();

  useEffect(() => {
    const loadTrendingMovies = async () => {
      const data = await fetchTrendingMovies();
      if (data?.results) {
        setMovies(data.results.slice(0, 5));
      }
      setLoading(false);
    };
    loadTrendingMovies();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  const currentMovie = movies[currentIndex];
  const backdropUrl = getImageUrl(currentMovie?.backdrop_path, 1280);
  const inWatchlist = isInWatchlist(currentMovie?.id);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  return (
    <motion.div
      key={currentIndex}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative h-screen bg-slate-950 overflow-hidden"
    >
      {/* Background */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0"
      >
        <img
          src={backdropUrl}
          alt={currentMovie?.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/1920x1080?text=Movie";
          }}
        />

        {/* Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>

        {/* Animated Glow */}
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute inset-0 opacity-10"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.3) 0%, transparent 70%)",
            backgroundSize: "200% 200%",
          }}
        ></motion.div>
      </motion.div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-6 sm:px-12 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="space-y-6 max-w-2xl"
        >
          {/* Trending Badge */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/50 rounded-full px-4 py-2 w-fit"
          >
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-red-400 text-sm font-semibold">
              TRENDING NOW
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight"
          >
            {currentMovie?.title}
          </motion.h1>

          {/* Meta Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-4 text-slate-300 text-lg"
          >
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 font-bold">★</span>
              <span>{currentMovie?.vote_average?.toFixed(1) || "N/A"}/10</span>
            </div>
            <span className="text-slate-500">•</span>
            <span>{currentMovie?.release_date?.split("-")[0]}</span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-300 text-lg line-clamp-3 max-w-xl"
          >
            {currentMovie?.overview}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4 pt-6 flex-wrap"
          >
            <Link to={`/movie/${currentMovie?.id}`}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 px-8 rounded-lg flex items-center gap-2 text-lg transition-all shadow-lg hover:shadow-cyan-500/50"
              >
                <Play size={24} fill="currentColor" />
                Watch Now
              </motion.button>
            </Link>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addToWatchlist(currentMovie)}
              className={`py-4 px-8 rounded-lg font-bold text-lg flex items-center gap-2 transition-all ${
                inWatchlist
                  ? "bg-amber-500/20 border border-amber-500 text-amber-400"
                  : "bg-slate-700/50 border border-slate-600 text-white hover:bg-slate-700"
              }`}
            >
              <Bookmark size={24} />
              {inWatchlist ? "In Watchlist" : "Add Watchlist"}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 right-12 flex gap-4 z-30">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevSlide}
          className="bg-white/10 hover:bg-white/20 backdrop-blur p-3 rounded-full transition-all"
        >
          <ChevronLeft size={24} className="text-white" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextSlide}
          className="bg-white/10 hover:bg-white/20 backdrop-blur p-3 rounded-full transition-all"
        >
          <ChevronRight size={24} className="text-white" />
        </motion.button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-30">
        {movies.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentIndex(index)}
            animate={{
              scale: index === currentIndex ? 1.2 : 1,
              opacity: index === currentIndex ? 1 : 0.5,
            }}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? "w-8 bg-cyan-500" : "w-2 bg-slate-400"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
};
