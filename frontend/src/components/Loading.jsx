import React from 'react';

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {/* Spinner */}
      <div className="relative w-24 h-24 animate-spin rounded-full bg-gradient-to-r from-[#ED643F] to-[#EFE4B0]">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-[var(--color-bg-primary)] rounded-full border-4 border-t-[var(--color-text-primary)] border-b-[var(--color-text-primary)] border-l-transparent border-r-transparent"></div>
      </div>
      {/* Loading Text */}
      <h2 className="mt-8 text-3xl font-bold tracking-widest animate-pulse" style={{ color: 'var(--color-text-primary)' }}>
        ANALYZING VOICE DATA...
      </h2>
    </div>
  );
};

export default Loading;