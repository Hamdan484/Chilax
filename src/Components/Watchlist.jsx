import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MovieGrid } from "./MovieGrid";
import { useMovieContext } from "../Context/MovieContext";

function Watchlist() {
  const { watchlist } = useMovieContext();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 min-h-screen">
        <div className="space-y-4">
          <h1 className="text-4xl font-black">Your Watchlist</h1>
          <p className="text-slate-400 text-base sm:text-lg">
            All bookmarked movies are stored here for later viewing.
          </p>
        </div>

        <MovieGrid movies={watchlist} title="Saved for Later" />
      </main>
      <Footer />
    </div>
  );
}

export default Watchlist;
