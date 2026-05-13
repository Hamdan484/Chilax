import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MovieProvider } from "./Context/MovieContext";
import { Home } from "./Pages/Home";
import { MovieDetails } from "./Pages/MovieDetails";
import { SearchResults } from "./Pages/SearchResults";
import { WatchPage } from "./Pages/WatchPage";
import Trending from "./Components/Trending";
import Popular from "./Components/Popular";
import Favorites from "./Components/Favourites";
import Watchlist from "./Components/Watchlist";

function App() {
  return (
    <Router basename="/Chilax">
      <MovieProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/watch/:id" element={<WatchPage />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/popular" element={<Popular />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </MovieProvider>
    </Router>
  );
}

export default App;
