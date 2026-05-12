import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MovieGrid } from "./MovieGrid";
import { useMovieContext } from "../Context/MovieContext";

function Favourites() {
  const { favorites } = useMovieContext();

  return (
    <div className=" bg-slate-950 text-white ">
      <Navbar />
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 min-h-screen"> 
        <div className="space-y-4 ">
          <h1 className="text-4xl font-black">Your Favorites</h1>
          <p className="text-slate-400 text-base sm:text-lg ">
            Movies you liked are saved here. Tap the heart icon to remove them
            from your favorites.
          </p>
        </div>

        <MovieGrid movies={favorites} title="Favorite Movies" />
      </main>
      
     
        <Footer />
      
    </div>
  );
}

export default Favourites;
