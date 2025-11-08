
import React from 'react';
import { GemIcon } from './icons';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="relative w-24 h-24">
        <GemIcon className="w-24 h-24 text-emerald-500 animate-pulse" />
      </div>
      <p className="mt-6 text-xl font-semibold text-gray-300">{message}</p>
    </div>
  );
};

export default Loader;
