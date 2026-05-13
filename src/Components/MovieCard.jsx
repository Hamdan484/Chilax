import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Play, Star, Bookmark } from "lucide-react";
import { useMovieContext } from "../Context/MovieContext";
import { getImageUrl } from "../services/api";

export const MovieCard = ({ movie, index = 0 }) => {
  const { addFavorite, addToWatchlist, isFavorite, isInWatchlist } =
    useMovieContext();
  const backdropUrl = getImageUrl(movie.poster_path);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
  const liked = isFavorite(movie.id);
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      className="group relative h-80 rounded-xl overflow-hidden cursor-pointer "
    >
      {/* Background Image */}
      <div className="absolute inset-0 ">
        <img
          src={backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 border border-blue-500 rounded-xl overflow-hidden"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x450?text=No+Image";
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
      </div>

      {/* Rating Badge */}
      <motion.div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 z-10">
        <Star size={16} className="text-yellow-400 fill-yellow-400" />
        <span className="text-sm font-bold text-white">{rating}</span>
      </motion.div>

      {/* Favorite Button */}
      <motion.button
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.preventDefault();
          addFavorite(movie);
        }}
        className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur p-2 rounded-full hover:bg-red-500/80 transition-colors"
      >
        <Heart
          size={20}
          className={liked ? "fill-red-500 text-red-500" : "text-slate-300"}
        />
      </motion.button>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-cyan-400 transition-colors">
            {movie.title}
          </h3>
          <p className="text-sm text-slate-300 line-clamp-2">
            {movie.overview || "No description available"}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
          <Link to={`/movie/${movie.id}`} className="flex-1">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition-all"
            >
              <Play size={16} fill="currentColor" />
              Details
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.preventDefault();
              addToWatchlist(movie);
            }}
            className={`px-4 bg-slate-700/80 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2 justify-center ${
              inWatchlist ? "bg-amber-500/80 text-slate-950" : ""
            }`}
          >
            <Bookmark size={16} />
            {inWatchlist ? "Saved" : "Bookmark"}
          </motion.button>
        </div>
      </div>

      {/* Date Badge */}
      <div className="absolute bottom-4 left-4 text-xs text-slate-400">
        {movie.release_date?.split("-")[0] || "N/A"}
      </div>
    </motion.div>
  );
};
