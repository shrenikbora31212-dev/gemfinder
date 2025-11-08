
import React, { useState, useCallback, useRef } from 'react';
import { FileIcon, GemIcon } from './icons';

interface WelcomeScreenProps {
  onFileChange: (file: File | null) => void;
  error: string | null;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onFileChange, error }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileChange(e.dataTransfer.files[0]);
    }
  }, [onFileChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileChange(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl text-center">
      <div className="flex justify-center items-center gap-4 mb-6">
        <GemIcon className="w-16 h-16 text-emerald-400" />
        <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
          GemFinder
        </h1>
      </div>
      <p className="mt-4 text-lg text-gray-400">
        Upload a PDF or DOCX file with questions to start your quiz.
      </p>

      <div 
        className={`mt-10 p-8 border-2 border-dashed rounded-lg transition-colors duration-300 ${isDragging ? 'border-emerald-400 bg-gray-800' : 'border-gray-600 hover:border-gray-500'}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          ref={fileInputRef} 
          type="file" 
          className="hidden" 
          accept=".pdf,.docx" 
          onChange={handleChange} 
        />
        <div className="flex flex-col items-center justify-center space-y-4">
          <FileIcon className="w-12 h-12 text-gray-500"/>
          <p className="text-gray-400">
            <span className="font-semibold text-emerald-400 cursor-pointer" onClick={onButtonClick}>Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500">PDF or DOCX files supported</p>
          <button 
            onClick={onButtonClick} 
            className="mt-4 px-6 py-2 bg-emerald-500 text-white font-semibold rounded-lg shadow-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-opacity-75"
          >
            Select File
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-900/50 border border-red-500 text-red-300 rounded-lg">
          <p className="font-semibold">Oh no! Something went wrong.</p>
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default WelcomeScreen;
