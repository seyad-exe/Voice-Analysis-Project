import React, { useEffect, useRef } from 'react';
import WaveSurfer from 'wavesurfer.js';

const Waveform = ({ audioUrl }) => {
  const waveformRef = useRef(null);
  const wavesurfer = useRef(null);

  useEffect(() => {
    if (waveformRef.current && audioUrl) {
      // Initialize WaveSurfer
      wavesurfer.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: '#4F46E5', // Indigo-600
        progressColor: '#818CF8', // Indigo-400
        cursorColor: '#312E81',
        barWidth: 2,
        barRadius: 3,
        responsive: true,
        height: 100,
      });

      wavesurfer.current.load(audioUrl);

      // Cleanup on unmount
      return () => wavesurfer.current.destroy();
    }
  }, [audioUrl]);

  const handlePlayPause = () => {
    if (wavesurfer.current) {
      wavesurfer.current.playPause();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto my-4 p-4 bg-gray-50 rounded-lg">
      <div ref={waveformRef} className="w-full" />
      <button 
        onClick={handlePlayPause}
        className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Play / Pause
      </button>
    </div>
  );
};

export default Waveform;