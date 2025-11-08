
import React, { useState, useCallback } from 'react';
import { AppState, Question } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import Loader from './components/Loader';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import { extractText } from './services/fileParser';
import { extractQuestions } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.Welcome);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [time, setTime] = useState({ start: 0, end: 0 });

  const handleFileChange = useCallback(async (file: File | null) => {
    if (!file) return;

    setAppState(AppState.Parsing);
    setError(null);

    try {
      const text = await extractText(file);
      if(!text.trim()){
        throw new Error("Could not extract any text from the document. It might be empty or image-based.");
      }
      const parsedQuestions = await extractQuestions(text);
      if (parsedQuestions.length === 0) {
        throw new Error("No questions could be found in the document. Please try a different file.");
      }
      setQuestions(parsedQuestions);
      setUserAnswers(new Array(parsedQuestions.length).fill(''));
      setAppState(AppState.InProgress);
      setTime({ start: Date.now(), end: 0 });
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setAppState(AppState.Welcome);
    }
  }, []);

  const handleQuizFinish = (finalAnswers: string[]) => {
    setUserAnswers(finalAnswers);
    setTime(t => ({ ...t, end: Date.now() }));
    setAppState(AppState.Finished);
  };

  const handleRestart = () => {
    setAppState(AppState.Welcome);
    setQuestions([]);
    setError(null);
    setUserAnswers([]);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.Welcome:
        return <WelcomeScreen onFileChange={handleFileChange} error={error} />;
      case AppState.Parsing:
        return <Loader message="GemFinder is analyzing your document..." />;
      case AppState.InProgress:
        return <QuizScreen questions={questions} onFinish={handleQuizFinish} />;
      case AppState.Finished:
        return <ResultsScreen questions={questions} userAnswers={userAnswers} timeTaken={time.end - time.start} onRestart={handleRestart} />;
      default:
        return <WelcomeScreen onFileChange={handleFileChange} error={error} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 font-sans">
      {renderContent()}
    </div>
  );
};

export default App;
