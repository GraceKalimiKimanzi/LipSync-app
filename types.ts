
export interface GenerationState {
  isGenerating: boolean;
  status: string;
  progress: number;
  videoUrl?: string;
  error?: string;
}

export interface MediaFiles {
  image: File | null;
  audio: File | null;
  imageData: string | null;
  audioData: string | null;
}
