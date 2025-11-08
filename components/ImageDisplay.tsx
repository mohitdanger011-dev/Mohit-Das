
import React from 'react';
import { Loader } from './Loader';

interface ImageDisplayProps {
  originalImage: string;
  repairedImage: string | null;
  isLoading: boolean;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalImage, repairedImage, isLoading }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
      <div className="flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-4 text-gray-300">Original</h3>
        <div className="w-full aspect-square bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700">
          <img src={originalImage} alt="Original" className="w-full h-full object-contain" />
        </div>
      </div>
      <div className="flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-4 text-gray-300">Repaired</h3>
        <div className="w-full aspect-square bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700 flex items-center justify-center relative">
          {isLoading ? (
            <Loader />
          ) : repairedImage ? (
            <>
              <img src={repairedImage} alt="Repaired" className="w-full h-full object-contain" />
              <a
                href={repairedImage}
                download="repaired-photo.png"
                className="absolute bottom-4 right-4 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors shadow-lg"
              >
                Download
              </a>
            </>
          ) : (
            <div className="text-gray-500 text-center p-4">Your repaired photo will appear here.</div>
          )}
        </div>
      </div>
    </div>
  );
};
