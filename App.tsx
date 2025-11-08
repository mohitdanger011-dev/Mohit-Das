
import React, { useState, useCallback } from 'react';
import { RepairType } from './types';
import { fileToBase64 } from './utils/imageUtils';
import { repairImage } from './services/geminiService';
import { FileUpload } from './components/FileUpload';
import { ImageDisplay } from './components/ImageDisplay';

const Header: React.FC = () => (
  <header className="text-center p-6">
    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
      AI Photo Repair
    </h1>
    <p className="mt-2 text-lg text-gray-400">Bring Your Memories Back to Life! ❤️</p>
  </header>
);

interface ControlButtonProps {
  onClick: () => void;
  disabled: boolean;
  isPrimary?: boolean;
  children: React.ReactNode;
}

const ControlButton: React.FC<ControlButtonProps> = ({ onClick, disabled, isPrimary = false, children }) => {
  const baseClasses = "w-full flex items-center justify-center px-4 py-3 rounded-lg font-semibold transition-all duration-300 ease-in-out shadow-md disabled:opacity-50 disabled:cursor-not-allowed";
  const primaryClasses = "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transform hover:scale-105";
  const secondaryClasses = "bg-gray-700 hover:bg-gray-600 text-gray-200";

  return (
    <button onClick={onClick} disabled={disabled} className={`${baseClasses} ${isPrimary ? primaryClasses : secondaryClasses}`}>
      {children}
    </button>
  );
};

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [repairedImage, setRepairedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback(async (file: File) => {
    try {
      setError(null);
      setIsLoading(true);
      const base64 = await fileToBase64(file);
      setOriginalImage(base64);
      setRepairedImage(null); // Clear previous result
    } catch (err) {
      setError('Failed to load image. Please try another file.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleRepair = useCallback(async (repairType: RepairType) => {
    if (!originalImage) return;

    try {
      setError(null);
      setIsLoading(true);
      setRepairedImage(null);
      const result = await repairImage(originalImage, repairType);
      setRepairedImage(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);

  const handleReset = () => {
    setOriginalImage(null);
    setRepairedImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <main className="container mx-auto w-full max-w-7xl flex-grow flex flex-col items-center">
        <Header />
        
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative my-4 max-w-4xl w-full" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
            <span className="absolute top-0 bottom-0 right-0 px-4 py-3" onClick={() => setError(null)}>
              <svg className="fill-current h-6 w-6 text-red-400" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/></svg>
            </span>
          </div>
        )}

        {!originalImage && <FileUpload onImageUpload={handleImageUpload} disabled={isLoading} />}
        
        {originalImage && (
          <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl mt-8">
            <div className="lg:w-2/3">
              <ImageDisplay originalImage={originalImage} repairedImage={repairedImage} isLoading={isLoading} />
            </div>
            <div className="lg:w-1/3 flex flex-col space-y-4">
              <h3 className="text-2xl font-bold text-center text-gray-300">Repair Options</h3>
              <ControlButton onClick={() => handleRepair(RepairType.ONE_TAP_MAGIC)} disabled={isLoading} isPrimary>
                ✨ One-Tap Magic
              </ControlButton>
              <ControlButton onClick={() => handleRepair(RepairType.AUTO_REPAIR)} disabled={isLoading}>
                🔧 Auto Repair
              </ControlButton>
              <ControlButton onClick={() => handleRepair(RepairType.COLORIZE)} disabled={isLoading}>
                🎨 Color Restoration
              </ControlButton>
              <ControlButton onClick={() => handleRepair(RepairType.FACE_CLARITY)} disabled={isLoading}>
                🧠 AI Face Clarity
              </ControlButton>
              <ControlButton onClick={() => handleRepair(RepairType.DETAIL_RECOVERY)} disabled={isLoading}>
                ✨ Smart Detail Recovery
              </ControlButton>
              <button
                onClick={handleReset}
                className="w-full mt-4 px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition"
              >
                Start Over
              </button>
            </div>
          </div>
        )}
      </main>
      <footer className="text-center py-4 mt-8 text-gray-500 text-sm">
        <p>Powered by Gemini AI. Restoring memories, one photo at a time.</p>
      </footer>
    </div>
  );
};

export default App;
