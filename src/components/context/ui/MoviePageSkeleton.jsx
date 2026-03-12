import React from 'react';
import MovieSkeleton from './MovieSkeleton';
const MoviePageSkeleton = () => {
    const s = 'bg-zinc-800 animate-pulse rounded-lg';

    return (
        <>
            <div className='flex flex-col lg:flex-row min-h-screen bg-zinc-950'>
                {/* Poster */}
                <div className={`bg-zinc-800 animate-pulse w-full h-72 sm:h-96 lg:w-96 lg:h-screen flex-shrink-0`} />

                {/* Right - Content */}
                <div className='flex-1 p-6 lg:p-12 flex flex-col gap-4'>
                    <div className={`${s} h-10 w-3/5`} />
                    <div className={`${s} h-5 w-1/3`} />
                    <div className='flex gap-2'>
                        <div className={`${s} h-8 w-20 rounded-full`} />
                        <div className={`${s} h-8 w-20 rounded-full`} />
                        <div className={`${s} h-8 w-20 rounded-full`} />
                    </div>
                    <div className={`${s} h-4 w-full mt-2`} />
                    <div className={`${s} h-4 w-full`} />
                    <div className={`${s} h-4 w-3/4`} />
                    <div className='grid grid-cols-3 gap-3 mt-4'>
                        <div className={`${s} h-20 lg:h-24`} />
                        <div className={`${s} h-20 lg:h-24`} />
                        <div className={`${s} h-20 lg:h-24`} />
                    </div>
                </div>
            </div>

            {/* Recommended */}
            <div className='bg-zinc-950 px-6 py-8 lg:px-12 lg:py-10'>
                <div className={`${s} h-7 w-48 mb-6`} />
                <div className='flex flex-wrap gap-4 justify-center'>
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className={`${s} w-48 h-72`} />
                    ))}
                </div>
            </div>
        </>
    )
}

export default MoviePageSkeleton;

