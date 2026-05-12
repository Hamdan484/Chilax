import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Play,
  ArrowLeft,
  Star,
  Calendar,
  Users,
  Bookmark,
  Heart,
} from "lucide-react";
import { fetchMovieDetails, getImageUrl } from "../services/api";
import { Navbar } from "../Components/Navbar";
import { Footer } from "../Components/Footer";
import { LoadingSpinner } from "../Components/LoadingSpinner";
import { useMovieContext } from "../Context/MovieContext";
import { MovieGrid } from "../Components/MovieGrid";

export const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToWatchlist, addFavorite, isInWatchlist, isFavorite } =
    useMovieContext();

  useEffect(() => {
    const loadMovie = async () => {
      const data = await fetchMovieDetails(id);
      if (data) {
        setMovie(data);
      }
      setLoading(false);
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-slate-400 text-xl">Movie not found</p>
      </div>
    );
  }

  const backdropUrl = getImageUrl(movie.backdrop_path, 1280);
  const posterUrl = getImageUrl(movie.poster_path);
  const inWatchlist = isInWatchlist(movie.id);
  const favorite = isFavorite(movie.id);
  const trailer = movie.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube",
  );
  const cast = movie.credits?.cast?.slice(0, 6) || [];
  const similarMovies = movie.similar?.results?.slice(0, 8) || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-950"
    >
      <Navbar />

      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 md:h-screen max-h-96 md:max-h-screen overflow-hidden"
      >
        <img
          src={backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/1920x1080?text=Movie";
          }}
        />

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/0 via-slate-950/30 to-slate-950"></div>

        {/* Back Button */}
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-8 left-8 z-20 bg-slate-900/80 backdrop-blur p-3 rounded-full hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft size={24} className="text-white" />
          </motion.button>
        </Link>
      </motion.div>

      {/* Main Content */}
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
        >
          {/* Poster */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-1 flex justify-center md:justify-start"
          >
            <motion.div
              whileHover={{ y: -10 }}
              className="w-48 rounded-xl overflow-hidden shadow-2xl"
            >
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full h-auto object-cover hidden md:block"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x450?text=No+Image";
                }}
              />
            </motion.div>
          </motion.div>

          {/* Movie Info */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-3 space-y-6"
          >
            {/* Title */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-black text-white mb-2"
              >
                {movie.title}
              </motion.h1>
              {movie.tagline && (
                <p className="text-xl text-cyan-400 italic">{movie.tagline}</p>
              )}
            </div>

            {/* Meta Info */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 items-center"
            >
              <div className="flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/50 px-3 py-2 rounded-full">
                <Star size={18} className="text-yellow-400 fill-yellow-400" />
                <span className="text-white font-bold">
                  {movie.vote_average?.toFixed(1)}/10
                </span>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <Calendar size={18} className="text-slate-400" />
                <span>{movie.release_date?.split("-")[0]}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <Users size={18} className="text-slate-400" />
                <span>{movie.vote_count?.toLocaleString()} votes</span>
              </div>

              {movie.runtime && (
                <div className="text-slate-300">
                  {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </div>
              )}
            </motion.div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-2"
              >
                {movie.genres.map((genre) => (
                  <motion.span
                    key={genre.id}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/50 text-cyan-300 px-6 py-1 rounded-full text-sm font-semibold "
                  >
                    {genre.name}
                  </motion.span>
                ))}
              </motion.div>
            )}

            {/* Overview */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h3 className="text-xl font-bold text-white">Overview</h3>
              <p className="text-slate-300 leading-relaxed">{movie.overview}</p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              {trailer && (
                <motion.a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-red-500/50"
                >
                  <Play size={20} fill="currentColor" />
                  Watch Trailer
                </motion.a>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addToWatchlist(movie)}
                className={`py-3 px-8 rounded-lg font-bold flex items-center gap-2 transition-all ${
                  inWatchlist
                    ? "bg-amber-500/20 border border-amber-500 text-amber-400 hover:bg-amber-500/30"
                    : "bg-slate-700/50 border border-slate-600 text-white hover:bg-slate-700"
                }`}
              >
                <Bookmark size={20} />
                {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addFavorite(movie)}
                className={`py-3 px-8 rounded-lg font-bold flex items-center gap-2 transition-all ${
                  favorite
                    ? "bg-red-500/20 border border-red-500 text-red-400 hover:bg-red-500/30"
                    : "bg-slate-700/50 border border-slate-600 text-white hover:bg-slate-700"
                }`}
              >
                <Heart size={20} fill={favorite ? "currentColor" : "none"} />
                {favorite ? "Favorited" : "Add to Favorites"}
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Cast Section */}
        {cast.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-16"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-black text-white mb-8"
            >
              Cast
            </motion.h2>

            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
              variants={containerVariants}
            >
              {cast.map((actor) => (
                <motion.div
                  key={actor.id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden group cursor-pointer"
                >
                  <div className="relative h-32 bg-slate-700 overflow-hidden">
                    {actor.profile_path && (
                      <img
                        src={getImageUrl(actor.profile_path)}
                        alt={actor.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  </div>
                  <div className="p-3">
                    <p className="text-white font-semibold text-sm truncate">
                      {actor.name}
                    </p>
                    <p className="text-slate-400 text-xs truncate">
                      {actor.character}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Similar Movies */}
        {similarMovies.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <MovieGrid movies={similarMovies} title="Similar Movies" />
          </motion.div>
        )}
      </main>

      <Footer />
    </motion.div>
  );
};
