
import React from 'react';
import { Question } from '../types';
import { CheckIcon, ClockIcon, GemIcon, RefreshIcon, XIcon } from './icons';

interface ResultsScreenProps {
  questions: Question[];
  userAnswers: string[];
  timeTaken: number;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ questions, userAnswers, timeTaken, onRestart }) => {
  const score = userAnswers.reduce((acc, answer, index) => {
    return answer.trim().toLowerCase() === questions[index].answer.trim().toLowerCase() ? acc + 1 : acc;
  }, 0);

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
  };

  const scorePercentage = (score / questions.length) * 100;

  return (
    <div className="w-full max-w-3xl text-center">
      <div className="p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700">
        <div className="flex justify-center items-center gap-3 mb-4">
            <GemIcon className="w-10 h-10 text-emerald-400" />
            <h1 className="text-4xl font-bold text-white">Quiz Complete!</h1>
        </div>
        <p className="text-gray-400 mb-8">Here's how you did:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-700/50 p-6 rounded-lg flex flex-col items-center justify-center">
                <p className="text-lg font-semibold text-gray-300">Your Score</p>
                <p className="text-5xl font-bold text-emerald-400 my-2">{score} / {questions.length}</p>
                <p className="text-2xl font-semibold text-white">{scorePercentage.toFixed(0)}%</p>
            </div>
            <div className="bg-gray-700/50 p-6 rounded-lg flex flex-col items-center justify-center">
                <ClockIcon className="w-10 h-10 text-gray-400 mb-2"/>
                <p className="text-lg font-semibold text-gray-300">Time Taken</p>
                <p className="text-4xl font-bold text-white mt-2">{formatTime(timeTaken)}</p>
            </div>
        </div>

        <div className="text-left max-h-60 overflow-y-auto space-y-4 pr-2">
            {questions.map((q, index) => {
                const isCorrect = userAnswers[index].trim().toLowerCase() === q.answer.trim().toLowerCase();
                return (
                    <div key={index} className={`p-4 rounded-lg ${isCorrect ? 'bg-green-900/50' : 'bg-red-900/50'}`}>
                        <div className="flex items-start gap-3">
                            {isCorrect ? <CheckIcon className="w-6 h-6 text-green-400 flex-shrink-0 mt-1"/> : <XIcon className="w-6 h-6 text-red-400 flex-shrink-0 mt-1"/>}
                            <div>
                                <p className="font-semibold text-gray-200">{q.question}</p>
                                <p className={`mt-1 ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>
                                    Your answer: <span className="font-bold">{userAnswers[index] || '(Not answered)'}</span>
                                </p>
                                {!isCorrect && (
                                     <p className="mt-1 text-green-300">
                                        Correct answer: <span className="font-bold">{q.answer}</span>
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
        
        <button
          onClick={onRestart}
          className="mt-10 inline-flex items-center gap-2 px-8 py-3 bg-emerald-500 text-white font-bold rounded-lg shadow-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-opacity-75 transition-transform transform hover:scale-105"
        >
          <RefreshIcon className="w-5 h-5"/>
          Try Another Quiz
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;
