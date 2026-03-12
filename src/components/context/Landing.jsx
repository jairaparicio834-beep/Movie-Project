import React, { useContext } from 'react';
import { AppContext } from './AppContext';
import Movie from './ui/Movie';
import MovieSkeleton from './ui/MovieSkeleton';

const Landing = () => {
    const { moviesList, inputValue, setInputValue, setSearch, loading } = useContext(AppContext)

    return (
        <main >
            <section className='bg-black flex flex-col gap-10 px-6 py-8 md:px-12 md:py-10'>
                <h2 className='text-white text-lg pl-5'>Search for your favorite movies. </h2>
                <input
                    className='bg-transparent border-b-2 border-white text-white placeholder-gray-400 outline-none pl-5 py-2 w-full focus:border-blue-400 transition duration-200'
                    type="text"
                    placeholder="Search movies..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') setSearch(inputValue) }}
                />

                <div className='flex flex-wrap gap-30 justify-center' >
                    {
                        loading ?
                            new Array(15).fill(0).map((_, index) => <MovieSkeleton key={index} />)
                            : moviesList.length === 0 ?
                                <div className='flex flex-col items-center justify-center h-64 gap-4'>
                                    <span className='text-6xl'>🎥</span>
                                    <p className='text-zinc-400 text-lg'>No results for "<span className='text-white'>{inputValue}</span>"</p>
                                    <button
                                        onClick={() => {
                                            setSearch('')
                                            setInputValue('')
                                        }
                                        }
                                        className='px-4 py-2 border border-zinc-600 text-zinc-400 rounded-full text-sm hover:border-white hover:text-white transition duration-200'
                                    >
                                        Clear search
                                    </button>
                                </div>
                                : moviesList.slice(0, 15).map((movie) => (
                                    <Movie key={movie.id} movie={movie} />
                                ))
                    }
                </div>
            </section>
        </main>
    );
}

export default Landing;
