import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../AppContext';
const Movie = ({ movie }) => {

    return (
        <>
            <div className='group relative w-48 rounded-lg overflow-hidden cursor-pointer'>
                <img className='w-full h-72 object-cover' src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} alt={movie.title} />

                {/* Overlay appears on hover */}
                <div className='absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 
       transition-opacity duration-300 flex flex-col justify-end p-3'>
                    <h2 className='text-white font-bold text-sm'>{movie.title}</h2>
                    <Link
                        to={`/movie/${movie.id}`}
                        className='mt-2 w-full text-center bg-white text-black text-xs font-semibold 
                 py-2 rounded-md hover:bg-yellow-400 transition-colors duration-200'
                    >
                        View More
                    </Link>
                </div>
            </div>

        </>
    );
}

export default Movie;
