import React from 'react';

const MovieSkeleton = () => {
    return (
        <div className='w-48 rounded-lg overflow-hidden'>
            <div className='bg-zinc-800 animate-pulse h-72 w-full' />
        </div>
    );
}

export default MovieSkeleton;
