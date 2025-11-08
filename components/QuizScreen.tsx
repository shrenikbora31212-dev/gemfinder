import React, { useState, useEffect } from 'react';
import { Question, QuestionType } from '../types';

interface QuizScreenProps {
  questions: Question[];
  onFinish: (answers: string[]) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>(new Array(questions.length).fill(''));
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      onFinish(userAnswers);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="w-full max-w-3xl p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700">
      <div className="flex justify-between items-center mb-6">
        <div className="text-lg font-semibold text-gray-300">
          Question <span className="text-emerald-400">{currentQuestionIndex + 1}</span> / {questions.length}
        </div>
        <div className="text-lg font-bold text-white bg-gray-700 px-4 py-1 rounded-full">
          {formatTime(timeElapsed)}
        </div>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-2 mb-8">
        <div 
          className="bg-emerald-500 h-2 rounded-full transition-all duration-300 ease-in-out" 
          style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight">
        {currentQuestion.question}
      </h2>

      <div className="space-y-4">
        {currentQuestion.type === QuestionType.MultipleChoice ? (
          currentQuestion.options.map((option, index) => (
            <label
              key={index}
              className={`block w-full p-4 rounded-lg border-2 transition-all cursor-pointer ${
                userAnswers[currentQuestionIndex] === option
                  ? 'bg-emerald-900/50 border-emerald-500'
                  : 'bg-gray-700/50 border-gray-600 hover:border-emerald-600'
              }`}
            >
              <input
                type="radio"
                name="option"
                value={option}
                checked={userAnswers[currentQuestionIndex] === option}
                onChange={() => handleAnswerChange(option)}
                className="hidden"
              />
              <span className="text-lg text-gray-200">{option}</span>
            </label>
          ))
        ) : (
          <input
            type="text"
            value={userAnswers[currentQuestionIndex]}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full p-4 bg-gray-700 border-2 border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        )}
      </div>

      <div className="mt-10 flex justify-between items-center">
        <button
          onClick={handlePrev}
          className="px-8 py-3 bg-gray-600 text-white font-bold rounded-lg shadow-md hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition-transform transform hover:scale-105 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed disabled:transform-none"
          disabled={currentQuestionIndex === 0}
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          className="px-8 py-3 bg-emerald-500 text-white font-bold rounded-lg shadow-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-opacity-75 transition-transform transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:transform-none"
          disabled={!userAnswers[currentQuestionIndex]}
        >
          {isLastQuestion ? 'Submit Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default QuizScreen;