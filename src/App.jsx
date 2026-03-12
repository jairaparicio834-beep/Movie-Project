import axios from 'axios'
import MoviePage from './components/context/pages/MoviePage';
import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppContext } from './components/context/AppContext';
import Landing from './components/context/Landing';
const API_KEY = '70c3c29a7101f3df06f54de13a067a33';
const API_BASE_URL = 'https://api.themoviedb.org/3';

function App() {
  const [moviesList, setMoviesList] = useState([]);
  const [search, setSearch] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  async function fetchMovies() {
    try {
      setTimeout(async () => {
        const endpoint = search.length > 0 ? `${API_BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(search)}` :
          `${API_BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc`;
        const { data } = await axios.get(endpoint);
        const movies = data.results;
        setMoviesList(movies)
        setLoading(false)
      }, 1000)
    }
    catch (e) {
      console.error(e)
      setError(true)
    }
  }
  useEffect(() => {
    setLoading(true)
    fetchMovies();
  }, [search])

  return (
    <AppContext.Provider value={{ moviesList, API_KEY, inputValue, setInputValue, search, setSearch, loading }}>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/movie/:id" element={<MoviePage />} />
        </Routes >
      </Router>
    </AppContext.Provider>
  )
}

export default App
