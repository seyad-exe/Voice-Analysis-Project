import React, { useState, useRef, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Mic, Upload, Play, Pause, Square, RefreshCcw, Loader2, Activity } from 'lucide-react';
import axios from 'axios';

// Neon Color Palette inspired by the reference image
const COLORS = ['#D946EF', '#FDE047', '#A855F7', '#3B82F6', '#10B981', '#F43F5E', '#8B5CF6'];

// Map specific colors to specific emotions
const EMOTION_COLORS = {
  Angry: '#f00606',
  Disgust: '#437806',
  Fear: '#320148',
  Happy: '#ff009d',
  Neutral: '#34D399',
  Sad: '#3e68a2',
  Surprise: '#f7f705'
};
export default function App() {
  // Application State
  const [view, setView] = useState('home'); // 'home' | 'loading' | 'dashboard'
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  
  // Audio State
  const [audioUrl, setAudioUrl] = useState(null);
  
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  // Handle File Upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      processAudio(file);
    }
  };

  // Handle Microphone Recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const file = new File([blob], "recording.wav");

        const url = URL.createObjectURL(blob);
        setAudioUrl(url);

        processAudio(file);

        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setError("Microphone access denied or unavailable.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      // Stop all audio tracks to release the mic
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  // API Call to FastAPI Backend
  const processAudio = async (file) => {
    setView('loading');
    setError(null);
    
    const formData = new FormData();
    // Append the file exactly as the FastAPI contract requires under the key 'file'
    formData.append('file', file);

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/analyze',
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      setResults({
        emotion: response.data.emotion,
        transcription: response.data.transcription,
        sincerity: response.data.sincerity,
        ai_detection: response.data.ai_detection,
        feedback: response.data.gemini_feedback // 🔥 IMPORTANT FIX
      });

      setView('dashboard');
    } catch (err) {
      console.error(err);
      setError("Failed to analyze audio.");
      setView('home');
    }
  };

  const resetApp = () => {
    setResults(null);
    setAudioUrl(null);
    setError(null);
    setView('home');
  };

  return (
    <div className="min-h-screen bg-[#0B031E] text-white selection:bg-purple-500/30">
      {view === 'home' && (
        <HomeView 
          onUpload={handleFileUpload} 
          onStartRecord={startRecording} 
          onStopRecord={stopRecording} 
          isRecording={isRecording} 
          error={error} 
        />
      )}
      {view === 'loading' && <LoadingView />}
      {view === 'dashboard' && results && (
        <DashboardView results={results} audioUrl={audioUrl} onReset={resetApp} />
      )}
    </div>
  );
}

// --- VIEWS ---

function HomeView({ onUpload, onStartRecord, onStopRecord, isRecording, error }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#D946EF] via-[#A855F7] to-[#FDE047] text-transparent bg-clip-text">
          Intelligent Voice Analysis
        </h1>
        <p className="text-gray-400 text-lg">Upload an audio file or record directly to analyze emotions, sincerity, and detect AI synthesis using deep learning.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-8 w-full max-w-xl justify-center">
        {/* Upload Card */}
        <div className="relative flex flex-col items-center justify-center p-8 bg-[#1A0B2E] border border-purple-500/30 rounded-2xl cursor-pointer hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all group">
  
  <Upload className="w-12 h-12 text-[#D946EF] mb-4 group-hover:-translate-y-1 transition-transform" />
  
  <span className="font-semibold text-lg">Upload Audio</span>
  <span className="text-sm text-gray-500 mt-2">WAV, MP3, or M4A</span>
  
  <input 
    type="file" 
    accept="audio/*" 
    onChange={onUpload} 
    className="absolute inset-0 opacity-0 cursor-pointer" 
  />
</div>

        {/* Record Card */}
        <div 
          onClick={isRecording ? onStopRecord : onStartRecord}
          className={`relative flex flex-col items-center justify-center p-8 bg-[#1A0B2E] border rounded-2xl cursor-pointer transition-all ${
            isRecording 
              ? 'border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.4)] animate-pulse' 
              : 'border-purple-500/30 hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]'
          }`}
        >
          {isRecording ? (
            <Square className="w-12 h-12 text-red-500 mb-4" fill="currentColor" />
          ) : (
            <Mic className="w-12 h-12 text-[#FDE047] mb-4 transition-transform" />
          )}
          <span className="font-semibold text-lg">{isRecording ? 'Stop Recording' : 'Record Voice'}</span>
          <span className="text-sm text-gray-500 mt-2">{isRecording ? 'Listening...' : 'Use Microphone'}</span>
        </div>
      </div>

      {error && (
        <div className="mt-8 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400">
          {error}
        </div>
      )}
    </div>
  );
}

function LoadingView() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="relative">
        <Activity className="w-20 h-20 text-[#D946EF] animate-ping absolute opacity-20" />
        <Loader2 className="w-20 h-20 text-[#D946EF] animate-spin relative z-10" />
      </div>
      <h2 className="mt-8 text-2xl font-medium tracking-widest text-purple-200 animate-pulse">
        ANALYZING VOICE DATA...
      </h2>
      <p className="mt-4 text-gray-500 text-sm max-w-xs text-center">
        Running audio through deep learning emotion, sincerity, and detection models.
      </p>
    </div>
  );
}

// function DashboardView({ results, audioUrl, onReset }) {
//   // Map emotion object to array for Recharts
//   const emotionData = Object.entries(results.emotion).map(([key, value]) => ({
//     name: key.charAt(0).toUpperCase() + key.slice(1),
//     value: parseFloat((value * 100).toFixed(2)) // Convert to percentage
//   })).sort((a, b) => b.value - a.value); // Sort highest first

//   const isReal = results.ai_detection.label === "Real";

//   return (
//     <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
//       {/* Header */}
//       <div className="flex items-center justify-between border-b border-purple-500/20 pb-6">
//         <div>
//           <h1 className="text-3xl font-bold text-white tracking-wide">Analysis Results</h1>
//           <p className="text-purple-300/60 mt-1">Intelligent Voice Analysis</p>
//         </div>
//         <button 
//           onClick={onReset}
//           className="flex items-center gap-2 px-4 py-2 bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 hover:text-white rounded-lg transition-colors border border-purple-500/30"
//         >
//           <RefreshCcw className="w-4 h-4" />
//           Analyze New File
//         </button>
//       </div>

//       {/* Main Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
//         {/* Top/Left Column: Audio & Emotions */}
//         <div className="lg:col-span-8 flex flex-col gap-6">
//           {/* Audio Player Card */}
//           <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
//             <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-4 font-semibold">Playback Input</h3>
//             <CustomAudioPlayer src={audioUrl} />
//           </div>

//           {/* Emotion Distribution */}
//           <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex-1 min-h-[350px] flex flex-col">
//             <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-2 font-semibold">Emotion Classification map</h3>
//             <div className="flex-1 w-full relative" style={{ minHeight: '350px' }}>
//               <div className="absolute inset-0"> 
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie
//                     data={emotionData}
//                     cx="50%"
//                     cy="50%"
//                     innerRadius={80}
//                     outerRadius={120}
//                     paddingAngle={3}
//                     dataKey="value"
//                     stroke="none"
//                   >
//                     {emotionData.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip 
//                     contentStyle={{ backgroundColor: '#0B031E', borderColor: '#A855F7', borderRadius: '8px', color: '#fff' }}
//                     itemStyle={{ color: '#fff' }}
//                     formatter={(value) => `${value}%`}
//                   />
//                 </PieChart>
//               </ResponsiveContainer>
//               </div>
//               {/* Center Text for dominant emotion */}
//               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
//                 <span className="text-3xl font-bold text-white">{emotionData[0].name}</span>
//                 <span className="text-sm text-purple-300">{emotionData[0].value}%</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Column: Sincerity & AI Detection */}
//         <div className="lg:col-span-4 flex flex-col gap-6">
//           {/* Sincerity Thermometer Card */}
//           <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-between">
//             <div>
//               <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-1 font-semibold">Sincerity Score</h3>
//               <p className="text-4xl font-bold text-[#FDE047]">{results.sincerity.toFixed(1)}<span className="text-lg text-gray-500">/10</span></p>
//             </div>
//             {/* Vertical Fill Bar */}
//             <div className="h-32 w-8 bg-black/40 rounded-full border border-purple-500/20 overflow-hidden relative">
//               <div 
//                 className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#FDE047] to-[#D946EF] rounded-full transition-all duration-1000 ease-out"
//                 style={{ height: `${(results.sincerity / 10) * 100}%` }}
//               />
//             </div>
//           </div>

//           {/* AI Detection Card */}
//           <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
//             <div className="flex justify-between items-end mb-4">
//               <h3 className="text-sm text-gray-400 uppercase tracking-wider font-semibold">AI Voice Detection</h3>
//               <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-widest ${isReal ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
//                 {results.ai_detection.label}
//               </span>
//             </div>
//             {/* Horizontal Fill Bar */}
//             <div className="h-4 w-full bg-black/40 rounded-full border border-gray-700/50 overflow-hidden mb-2">
//               <div 
//                 className={`h-full rounded-full transition-all duration-1000 ease-out ${isReal ? 'bg-green-500 shadow-[0_0_10px_#22C55E]' : 'bg-red-500 shadow-[0_0_10px_#EF4444]'}`}
//                 style={{ width: `${results.ai_detection.confidence}%` }}
//               />
//             </div>
//             <p className="text-right text-sm text-gray-400">{results.ai_detection.confidence}% Confidence</p>
//           </div>
//         </div>

//         {/* Bottom Span: Transcription & Feedback */}
//         <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
//             <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-3 font-semibold text-purple-300">Audio Transcription</h3>
//             <div className="max-h-40 overflow-y-auto pr-2 custom-scrollbar">
//               <p className="text-gray-300 leading-relaxed text-lg font-light italic">"{results.transcription}"</p>
//             </div>
//           </div>

//           <div className="bg-gradient-to-br from-[#1A0B2E] to-[#2D1B4E] p-6 rounded-2xl border border-[#D946EF]/30 shadow-[0_4px_20px_rgba(217,70,239,0.15)]">
//              <h3 className="text-sm uppercase tracking-wider mb-3 font-semibold text-[#D946EF]">Gemini Insight Feedback</h3>
//              <div className="max-h-40 overflow-y-auto pr-2 custom-scrollbar text-white/90">
//                <p className="leading-relaxed">{results.feedback}</p>
//              </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// --- CUSTOM AUDIO PLAYER UI ---
// Creates a stylized waveform-like progress bar
function DashboardView({ results, audioUrl, onReset }) {
  // Map emotion object to array for Recharts
  const emotionData = Object.entries(results.emotion).map(([key, value]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    value: parseFloat((value * 100).toFixed(2)) // Convert to percentage
  })).sort((a, b) => b.value - a.value); // Sort highest first

  // Extract the top 3 for the new mini-charts
  const top3Emotions = emotionData.slice(0, 3);
  const isReal = results.ai_detection.label === "Real";

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-purple-500/20 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide">Analysis Results</h1>
          <p className="text-purple-300/60 mt-1">Intelligent Voice Analysis</p>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 hover:text-white rounded-lg transition-colors border border-purple-500/30"
        >
          <RefreshCcw className="w-4 h-4" />
          Analyze New File
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Top/Left Column: Audio & Emotions */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Audio Player Card */}
          <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-4 font-semibold">Playback Input</h3>
            <CustomAudioPlayer src={audioUrl} />
          </div>

          {/* Emotion Distribution */}
          <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex-1 flex flex-col">
            <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-2 font-semibold">Emotion Classification Map</h3>
            <div className="flex-1 w-full relative" style={{ minHeight: '350px' }}>
              <div className="absolute inset-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={emotionData}
                      cx="50%"
                      cy="45%" // Lifted slightly to make room for legend
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="none"
                    >
                      {emotionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={EMOTION_COLORS[entry.name] || '#ffffff'} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0B031E', borderColor: '#A855F7', borderRadius: '8px', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                      formatter={(value) => `${value}%`}
                    />
                    {/* New Legend Component */}
                    <Legend 
                      verticalAlign="bottom" 
                      align="center" 
                      wrapperStyle={{ paddingTop: '20px' }}
                      formatter={(value) => <span className="text-gray-300 text-xs px-1">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Center Text for dominant emotion */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                <span className="text-3xl font-bold text-white">{emotionData[0].name}</span>
                <span className="text-sm text-purple-300">{emotionData[0].value}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sincerity, AI Detection, & Top 3 Emotions */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Sincerity Thermometer Card */}
          <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-1 font-semibold">Vocal Energy Score</h3>
              <p className="text-4xl font-bold text-[#FDE047]">{results.sincerity.toFixed(1)}<span className="text-lg text-gray-500">/10</span></p>
            </div>
            {/* Vertical Fill Bar */}
            <div className="h-32 w-8 bg-black/40 rounded-full border border-purple-500/20 overflow-hidden relative">
              <div 
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#FDE047] to-[#D946EF] rounded-full transition-all duration-1000 ease-out"
                style={{ height: `${(results.sincerity / 10) * 100}%` }}
              />
            </div>
          </div>

          {/* AI Detection Card */}
          <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-sm text-gray-400 uppercase tracking-wider font-semibold">AI Voice Detection</h3>
              <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-widest ${isReal ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                {results.ai_detection.label}
              </span>
            </div>
            {/* Horizontal Fill Bar */}
            <div className="h-4 w-full bg-black/40 rounded-full border border-gray-700/50 overflow-hidden mb-2">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${isReal ? 'bg-green-500 shadow-[0_0_10px_#22C55E]' : 'bg-red-500 shadow-[0_0_10px_#EF4444]'}`}
                style={{ width: `${results.ai_detection.confidence}%` }}
              />
            </div>
            <p className="text-right text-sm text-gray-400">{results.ai_detection.confidence}% Confidence</p>
          </div>

          {/* Top 3 Emotions Mini-Charts */}
          <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex-1 flex flex-col justify-center">
            <h3 className="text-sm text-gray-400 uppercase tracking-wider font-semibold mb-4 text-center">Top 3 Detected Emotions</h3>
            <div className="flex justify-between items-center gap-2">
              {top3Emotions.map((emo, index) => (
                <MiniPieChart 
                  key={index} 
                  name={emo.name} 
                  value={emo.value} 
                  color={EMOTION_COLORS[emo.name]} 
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Span: Transcription & Feedback */}
        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-3 font-semibold text-purple-300">Audio Transcription</h3>
            <div className="max-h-40 overflow-y-auto pr-2 custom-scrollbar">
              <p className="text-gray-300 leading-relaxed text-lg font-light italic">"{results.transcription}"</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1A0B2E] to-[#2D1B4E] p-6 rounded-2xl border border-[#D946EF]/30 shadow-[0_4px_20px_rgba(217,70,239,0.15)]">
             <h3 className="text-sm uppercase tracking-wider mb-3 font-semibold text-[#D946EF]">Gemini Insight Feedback</h3>
             <div className="max-h-40 overflow-y-auto pr-2 custom-scrollbar text-white/90">
               <p className="leading-relaxed">{results.feedback}</p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
function CustomAudioPlayer({ src }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100 || 0);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <div className="flex items-center gap-4">
      <audio 
        ref={audioRef} 
        src={src} 
        onTimeUpdate={handleTimeUpdate} 
        onEnded={handleEnded} 
        className="hidden" 
      />
      
      <button 
        onClick={togglePlay}
        className="w-12 h-12 flex items-center justify-center rounded-full bg-[#D946EF]/20 text-[#D946EF] border border-[#D946EF]/50 hover:bg-[#D946EF]/40 transition-colors shrink-0"
      >
        {isPlaying ? <Pause className="w-5 h-5" fill="currentColor" /> : <Play className="w-5 h-5 ml-1" fill="currentColor" />}
      </button>

      {/* Stylized Progress Bar mimicking a waveform track */}
      <div className="flex-1 h-8 flex items-center bg-black/30 rounded-lg px-2 border border-purple-500/20 relative overflow-hidden">
         {/* Background pattern mimicking wave bars */}
         <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, #A855F7 2px, #A855F7 4px)'}}></div>
         
         {/* Fill representing playback progress */}
         <div 
           className="absolute top-0 left-0 bottom-0 bg-[#A855F7]/40 backdrop-blur-sm transition-all duration-100 ease-linear"
           style={{ width: `${progress}%` }}
         >
           <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-[#D946EF] shadow-[0_0_8px_#D946EF]"></div>
         </div>
      </div>
    </div>
  );
}
// --- MINI PIE CHART COMPONENT ---
function MiniPieChart({ name, value, color }) {
  // Create data for a mini-donut: the emotion vs the remainder of 100%
  const data = [
    { name: name, value: value },
    { name: 'Other', value: 100 - value }
  ];

  return (
    <div className="flex flex-col items-center w-1/3">
      <div className="w-full h-20 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={20}
              outerRadius={32}
              dataKey="value"
              stroke="none"
              startAngle={90}
              endAngle={-270}
            >
              <Cell fill={color} />
              <Cell fill="rgba(255,255,255,0.05)" /> {/* Faint background track */}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <span className="text-xs text-white font-medium mt-1 truncate w-full text-center">{name}</span>
      <span className="text-[10px] text-gray-400">{value}%</span>
    </div>
  );
}