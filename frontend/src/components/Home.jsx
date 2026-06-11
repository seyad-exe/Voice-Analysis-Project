import React from 'react';

const Home = ({ onFileSelect, onStartRecording, isRecording }) => {
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      {/* Main Title */}
      <h1 className="text-6xl font-bold mb-12 tracking-wider" style={{ color: 'var(--color-text-primary)' }}>
        VOICE ANALYSIS
      </h1>

      {/* Container for Upload and Record buttons */}
      <div className="relative group">
        {/* Subtle glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#ED643F] to-[#EFE4B0] rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        
        <div className="relative flex items-center justify-between bg-[var(--color-bg-secondary)] rounded-full p-3 pl-8 w-[30rem] border-4 border-[var(--color-bg-primary)] shadow-xl">
          {/* File Upload Input (Hidden) and Label */}
          <input 
            id="file-upload" 
            type="file" 
            accept="audio/*" 
            onChange={handleFileChange} 
            className="hidden"
          />
          <label 
            htmlFor="file-upload" 
            className="flex-grow text-left cursor-pointer text-2xl font-semibold text-[var(--color-text-primary)] opacity-80 hover:opacity-100 transition-opacity"
          >
            choose file
          </label>
          
          {/* Divider */}
          <div className="border-l-2 border-[var(--color-bg-primary)] h-10 mx-4"></div>

          {/* Microphone/Stop Recording Button */}
          <button 
            onClick={onStartRecording}
            className={`flex items-center justify-center p-4 rounded-full transition-all duration-300 shadow-md ${
              isRecording ? 'bg-red-500 hover:bg-red-600 animate-pulse' : 'bg-[var(--color-text-primary)] hover:scale-105'
            }`}
            title={isRecording ? "Stop Recording" : "Start Recording"}
          >
             {isRecording ? (
               // Stop Icon
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[var(--color-bg-primary)]" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1zm4 0a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
               </svg>
             ) : (
               // Microphone Icon
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[var(--color-bg-primary)]" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
               </svg>
             )}
          </button>
        </div>
      </div>
      <p className="mt-6 text-lg opacity-80 font-semibold">Upload an audio file or click the mic to record.</p>
    </div>
  );
};

export default Home;