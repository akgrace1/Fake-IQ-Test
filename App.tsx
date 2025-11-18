
import React, { useState } from 'react';
import ResultScreen from './components/ResultScreen';
import QuestionScreen from './components/QuestionScreen';

type Screen = 'questions' | 'results';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('questions');

  const handleTestComplete = () => {
    setCurrentScreen('results');
  };

  const handleRetake = () => {
    setCurrentScreen('questions');
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 text-white flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-sm mx-auto bg-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {currentScreen === 'questions' && <QuestionScreen onComplete={handleTestComplete} />}
        {currentScreen === 'results' && <ResultScreen onRetake={handleRetake} />}
      </div>
    </div>
  );
}

export default App;
