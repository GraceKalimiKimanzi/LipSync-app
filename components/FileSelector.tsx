
import React from 'react';
import { MediaFiles } from '../types';

interface FileSelectorProps {
  media: MediaFiles;
  setMedia: React.Dispatch<React.SetStateAction<MediaFiles>>;
}

export const FileSelector: React.FC<FileSelectorProps> = ({ media, setMedia }) => {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMedia(prev => ({ ...prev, image: file, imageData: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMedia(prev => ({ ...prev, audio: file, audioData: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {/* Portrait Selection */}
      <div className="group relative flex flex-col items-center p-8 border-2 border-dashed border-slate-700 rounded-2xl hover:border-indigo-500 transition-all bg-slate-900/50 backdrop-blur-sm">
        <div className="w-full h-64 mb-4 rounded-lg overflow-hidden bg-slate-800 flex items-center justify-center">
          {media.imageData ? (
            <img src={media.imageData} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center p-4">
              <svg className="w-12 h-12 mx-auto text-slate-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-slate-400 text-sm font-medium">Select Portrait</p>
            </div>
          )}
        </div>
        <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-colors">
          Upload Image
          <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
        </label>
        <p className="mt-2 text-xs text-slate-500">Portrait photos work best</p>
      </div>

      {/* Audio Selection */}
      <div className="group relative flex flex-col items-center p-8 border-2 border-dashed border-slate-700 rounded-2xl hover:border-emerald-500 transition-all bg-slate-900/50 backdrop-blur-sm">
        <div className="w-full h-64 mb-4 rounded-lg overflow-hidden bg-slate-800 flex items-center justify-center">
          {media.audioData ? (
            <div className="w-full p-6 text-center">
              <svg className="w-16 h-16 mx-auto text-emerald-500 mb-4 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3V7.82l8-1.6V12.114A4.369 4.369 0 0015 12c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3V3z" />
              </svg>
              <p className="text-slate-200 font-medium truncate">{media.audio?.name}</p>
              <audio controls src={media.audioData} className="w-full mt-4 h-8" />
            </div>
          ) : (
            <div className="text-center p-4">
              <svg className="w-12 h-12 mx-auto text-slate-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              <p className="text-slate-400 text-sm font-medium">Select Voice Audio</p>
            </div>
          )}
        </div>
        <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-colors">
          Upload Audio
          <input type="file" accept="audio/*" className="hidden" onChange={handleAudioChange} />
        </label>
        <p className="mt-2 text-xs text-slate-500">WAV, MP3 supported</p>
      </div>
    </div>
  );
};
