import React, { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppContext } from '../AppContext';
import axios from 'axios';
import Movie from '../ui/Movie';
import MoviePageSkeleton from '../ui/MoviePageSkeleton';


const MoviePage = () => {
    const { API_KEY, moviesList, setSearch, setInputValue } = useContext(AppContext)
    const { id } = useParams()
    const [selectedMovie, setSelectedMovie] = useState(null)
    const [loading, setLoading] = useState(true)
    function fetchMovie() {
        setTimeout(async () => {
            const { data } = await axios.get(
                `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
            );
            console.log(data)
            setSelectedMovie(data)
            setLoading(false)
        }, 1000)
    }
    useEffect(() => {
        setLoading(true)
        window.scroll(0, 0)
        fetchMovie()
    }, [id])
    if (loading) return <MoviePageSkeleton />
    return (


        <>
            <Link to="/" className='absolute top-5 right-5 text-white z-10 '>
                <button onClick={() => {
                    setSearch('');
                    setInputValue('')
                }}>Go To Home</button></Link>
            <div className='min-h-screen bg-zinc-950 text-white flex flex-col lg:flex-row'>
                {/* Left - Poster */}
                <figure className='w-full h-72 sm:h-96 lg:w-96 lg:sticky lg:top-0 lg:h-screen flex-shrink-0'>
                    <img
                        className='w-full h-full object-contain lg:object-cover'
                        src={`https://image.tmdb.org/t/p/w500${selectedMovie?.poster_path}`}
                    />
                </figure>

                {/* Right - Info */}
                <div className='flex-1 p-6 lg:p-12 min-w-0'>
                    <h1 className='text-2xl sm:text-3xl lg:text-5xl font-black'>{selectedMovie?.title}</h1>
                    <p className='text-yellow-400 italic mt-2'>{selectedMovie?.tagline}</p>
                    <div className='flex flex-wrap gap-2 mt-4'>
                        {selectedMovie?.genres.map((g, index) => (
                            <span key={index} className='border border-zinc-600 px-3 py-1 rounded-full text-sm text-zinc-300'>{g.name}</span>
                        ))}
                    </div>
                    <p className='text-zinc-300 mt-6 text-base lg:text-lg leading-relaxed'>{selectedMovie?.overview}</p>
                    <div className='grid grid-cols-3 gap-4 mt-8'>
                        <div className='bg-zinc-900 rounded-xl p-3 lg:p-4 text-center'>
                            <p className='text-yellow-400 text-lg lg:text-2xl font-bold'>{Math.floor(selectedMovie?.vote_average)} / 10</p>
                            <p className='text-zinc-500 text-xs lg:text-sm mt-1'>Rating</p>
                        </div>
                        <div className='bg-zinc-900 rounded-xl p-3 lg:p-4 text-center'>
                            <p className='text-white text-lg lg:text-2xl font-bold'>{selectedMovie?.runtime}</p>
                            <p className='text-zinc-500 text-xs lg:text-sm mt-1'>Minutes</p>
                        </div>
                        <div className='bg-zinc-900 rounded-xl p-3 lg:p-4 text-center'>
                            <p className='text-white text-lg lg:text-2xl font-bold'>{selectedMovie?.release_date?.slice(0, 4)}</p>
                            <p className='text-zinc-500 text-xs lg:text-sm mt-1'>Year</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='bg-zinc-950 px-6 py-8 md:px-12 md:py-10'>
                <h2 className='text-white text-2xl font-bold mb-6'>Recommended</h2>
                <div className='flex flex-wrap gap-4 justify-center'>
                    {moviesList
                        .filter(movie => movie.id !== selectedMovie?.id)
                        .slice(0, 6)
                        .map(movie => (
                            <div key={movie.id} className='flex-shrink-0'>
                                <Movie movie={movie} />
                            </div>

                        ))}
                </div>
            </div>
        </>


    );
}

export default MoviePage;
