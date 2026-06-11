import React from 'react';

const SincerityBar = ({ score }) => {
  // Ensure score is a valid number, default to 0
  const validScore = typeof score === 'number' ? score : 0;
  // Calculate percentage (score / 10 * 100)
  const fillPercentage = Math.min(100, Math.max(0, (validScore / 10) * 100));

  return (
    <div className="flex flex-col items-center w-full h-full justify-center">
      <h3 className="text-xl font-bold mb-4 uppercase opacity-80 text-center text-[#ED643F]">
        Sincerity Score
      </h3>
      
      {/* Container: relative positioning anchors the absolute child */}
      <div className="relative w-12 h-40 bg-[#EFE4B0] border-2 border-[#ED643F] rounded-md overflow-hidden shadow-inner">
        {/* The Fill: Absolutely positioned to the bottom left */}
        <div 
          className="absolute bottom-0 left-0 w-full transition-all duration-1000 ease-out"
          style={{ 
            height: `${fillPercentage}%`, 
            backgroundColor: '#ED643F' // Hardcoded theme color for guaranteed visibility
          }}
        ></div>
      </div>
      
      {/* Score Text */}
      <div className="mt-4 text-3xl font-bold text-[#ED643F]">
        {validScore.toFixed(2)}<span className="text-lg opacity-70"> / 10</span>
      </div>
    </div>
  );
};

export default SincerityBar;