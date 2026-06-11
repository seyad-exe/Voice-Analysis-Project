import React from 'react';

const AIDetectionBar = ({ data }) => {
  if (!data) return null;
  const { label, confidence } = data;

  // Ensure confidence is a valid number
  const safeConfidence = typeof confidence === 'number' ? confidence : 0;

  // Determine color based on Real vs Fake
  const isReal = label.toLowerCase() === 'real';
  const barColor = isReal ? '#34D399' : '#F87171'; // Green for Real, Red for Fake

  return (
    <div className="flex flex-col items-center w-full h-full justify-center px-4">
      <h3 className="text-xl font-bold mb-6 uppercase opacity-80 text-center text-[#ED643F]">
        Authenticity
      </h3>
      
      {/* Result Label */}
      <div className="text-4xl font-extrabold uppercase mb-2 tracking-widest" style={{ color: barColor }}>
        {label}
      </div>
      
      {/* Confidence Percentage Text */}
      <div className="text-lg font-bold mb-2 text-[#ED643F]">
        {safeConfidence}% Confidence
      </div>

      {/* Horizontal Bar Container: relative positioning */}
      <div className="relative w-full max-w-[200px] h-6 bg-[#EFE4B0] border-2 border-[#ED643F] rounded-full overflow-hidden shadow-inner">
        {/* The Fill: Absolutely positioned to the top left */}
        <div 
          className="absolute top-0 left-0 h-full transition-all duration-1000 ease-out"
          style={{ 
            width: `${safeConfidence}%`, 
            backgroundColor: barColor 
          }}
        ></div>
      </div>
    </div>
  );
};

export default AIDetectionBar;