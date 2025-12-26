
import React, { useState, useRef, useEffect } from 'react';
import { FileSelector } from './components/FileSelector';
import { MediaFiles, GenerationState } from './types';
import { GeminiService } from './services/geminiService';

const App: React.FC = () => {
  const [media, setMedia] = useState<MediaFiles>({
    image: null,
    audio: null,
    imageData: null,
    audioData: null,
  });

  const [state, setState] = useState<GenerationState>({
    isGenerating: false,
    status: 'Ready to animate',
    progress: 0,
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Sync video and audio playback
  const handlePlay = () => {
    if (videoRef.current && audioRef.current) {
      videoRef.current.currentTime = 0;
      audioRef.current.currentTime = 0;
      videoRef.current.play();
      audioRef.current.play();
    }
  };

  const handleStartGeneration = async () => {
    if (!media.imageData) return;

    setState({
      isGenerating: true,
      status: 'Connecting to Gemini Studio...',
      progress: 10,
    });

    try {
      // Create a descriptive prompt for the lip sync
      const prompt = `Create a realistic 5-second video of the person in the source image speaking the words clearly. Focus on detailed lip movements that match human speech patterns. The person should have natural facial expressions, blinking, and slight head tilt to enhance realism. High quality studio lighting.`;
      
      const videoUrl = await GeminiService.generateLipSyncVideo(
        media.imageData, 
        prompt,
        (status) => setState(prev => ({ ...prev, status }))
      );

      setState({
        isGenerating: false,
        status: 'Success!',
        progress: 100,
        videoUrl,
      });
    } catch (error: any) {
      console.error(error);
      setState({
        isGenerating: false,
        status: 'Generation failed',
        progress: 0,
        error: error.message || 'An unexpected error occurred during animation.',
      });
    }
  };

  const isReady = !!media.imageData && !!media.audioData;

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
          LipSync AI Studio
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Animate your photos using Google Gemini's advanced video generation.
        </p>
      </div>

      {/* Main Content */}
      {!state.videoUrl && (
        <div className="w-full flex flex-col items-center">
          <FileSelector media={media} setMedia={setMedia} />
          
          <div className="mt-12 w-full max-w-md">
            <button
              onClick={handleStartGeneration}
              disabled={!isReady || state.isGenerating}
              className={`w-full py-4 px-8 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center space-x-3
                ${isReady && !state.isGenerating 
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white transform hover:-translate-y-1' 
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'}
              `}
            >
              {state.isGenerating ? (
                <>
                  <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Generating Video...</span>
                </>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  <span>Animate Portrait</span>
                </>
              )}
            </button>
            <p className="text-center mt-4 text-sm text-slate-500 font-medium">
              {state.status}
            </p>
            {state.error && (
              <div className="mt-4 p-4 bg-red-900/30 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
                {state.error}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Result Display */}
      {state.videoUrl && (
        <div className="w-full max-w-2xl bg-slate-900/80 border border-slate-700 p-8 rounded-3xl shadow-2xl backdrop-blur-md animate-in fade-in zoom-in duration-500">
          <h2 className="text-2xl font-bold mb-6 text-center text-slate-100">Generation Complete</h2>
          
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[9/16] max-h-[60vh] mx-auto bg-black">
            <video 
              ref={videoRef}
              src={state.videoUrl} 
              className="w-full h-full object-contain"
              playsInline
              loop
            />
            {media.audioData && (
              <audio 
                ref={audioRef}
                src={media.audioData} 
                className="hidden"
                loop
              />
            )}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/40 group">
                <button 
                  onClick={handlePlay}
                  className="bg-indigo-600/90 text-white p-6 rounded-full transform scale-125 hover:scale-150 transition-transform"
                >
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <button
              onClick={() => {
                const a = document.createElement('a');
                a.href = state.videoUrl!;
                a.download = 'lipsync_video.mp4';
                a.click();
              }}
              className="flex items-center justify-center space-x-2 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-all"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Save Video</span>
            </button>
            <button
              onClick={() => setState({ isGenerating: false, status: 'Ready', progress: 0, videoUrl: undefined })}
              className="py-3 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 rounded-xl font-semibold transition-all"
            >
              Create Another
            </button>
          </div>
          
          <div className="mt-6 p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-300 text-sm italic text-center">
            Tip: Press play to see the animation sync with your audio.
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-16 text-slate-500 text-xs flex flex-col items-center max-w-lg text-center gap-2">
        <p>Powered by Google Gemini 3 and Veo Video Generation.</p>
        <p>Requires an API key from a paid GCP project. Select your key to begin.</p>
      </div>
    </div>
  );
};

export default App;
