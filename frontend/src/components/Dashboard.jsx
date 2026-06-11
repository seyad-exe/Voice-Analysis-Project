import React from 'react';
import Waveform from './Waveform';
import EmotionPieChart from './EmotionPieChart';
import SincerityBar from './SincerityBar';
import AIDetectionBar from './AIDetectionBar';

const Dashboard = ({ audioUrl, emotionData, transcription, sincerityScore, aiDetectionData,feedback, onReset }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-[var(--color-bg-primary)] pt-10 pb-10">
      <h1 className="text-4xl font-bold mb-8 tracking-widest uppercase border-b-4 border-[var(--color-text-primary)] pb-2">
        Analysis Results
      </h1>

      <div className="w-[90%] max-w-6xl bg-[var(--color-bg-secondary)] rounded-3xl shadow-2xl p-8 border-4 border-[#d4c07b]">
        
        {/* Row 1: Waveform */}
        <div className="mb-8">
           <div className="bg-[var(--color-bg-primary)] p-4 rounded-xl shadow-inner border-2 border-[var(--color-text-primary)]">
             <Waveform audioUrl={audioUrl} />
           </div>
        </div>

        {/* Row 2: Three Column Grid for Visualizations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Emotion Pie Chart */}
          <div className="bg-[var(--color-bg-primary)] py-6 px-2 rounded-xl shadow-inner border-2 border-[var(--color-text-primary)] flex flex-col items-center justify-center">
             <h2 className="text-xl font-bold mb-2 text-center uppercase opacity-80">Emotion</h2>
             <div className="w-14 h-14"> 
                <EmotionPieChart data={emotionData} />
             </div>
          </div>

          {/* Sincerity Bar */}
          <div className="bg-[var(--color-bg-primary)] py-6 px-2 rounded-xl shadow-inner border-2 border-[var(--color-text-primary)]">
             <SincerityBar score={sincerityScore} />
          </div>

          {/* AI Detection Bar */}
          <div className="bg-[var(--color-bg-primary)] py-6 px-2 rounded-xl shadow-inner border-2 border-[var(--color-text-primary)]">
             <AIDetectionBar data={aiDetectionData} />
          </div>

        </div>

        {/* Row 3: Transcription Display */}
        <div className="bg-[var(--color-bg-primary)] p-6 rounded-xl shadow-inner border-2 border-[var(--color-text-primary)] flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-center uppercase opacity-80">Transcription</h2>
            <div className="flex-1 bg-white bg-opacity-50 p-4 rounded text-gray-800 italic overflow-y-auto max-h-48 text-center text-lg">
              {transcription ? (
                <p>"{transcription}"</p>
              ) : (
                <p className="text-gray-500">Processing text...</p>
              )}
            </div>
        </div>
        {/* Row 4: Gemini Feedback */}
        <div className="bg-[#EFE4B0] p-6 rounded-xl shadow-inner border-2 border-[#ED643F] flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-center uppercase opacity-80 text-[#ED643F]">AI Feedback Summary</h2>
            <div className="flex-1 bg-white bg-opacity-70 p-6 rounded-lg text-gray-900 text-lg leading-relaxed shadow-sm">
              {feedback ? (
                <p>{feedback}</p>
              ) : (
                <p className="text-gray-500 italic text-center">Generating insights...</p>
              )}
            </div>
        </div>
      </div>
      
      <button onClick={onReset} className="mt-8 px-8 py-3 bg-[var(--color-text-primary)] text-[var(--color-bg-primary)] rounded-full text-lg font-bold shadow-lg uppercase tracking-wider hover:scale-105 transition-transform">
        Start New Analysis
      </button>
    </div>
  );
};

export default Dashboard;