
import React from 'react';
import Logo from './Logo';
import ProgressBar from './ProgressBar';
import Button from './Button';

interface ResultScreenProps {
  onRetake: () => void;
}


const ResultScreen: React.FC<ResultScreenProps> = ({ onRetake }) => {
  const handleShare = () => {
    // In a real app, this would open a share dialog.
    console.log('Share Results clicked');
  };

  return (
    <div className="flex flex-col items-center justify-between p-8 space-y-6 min-h-[600px]">
      <div className="flex flex-col items-center space-y-4 text-center">
        <Logo />
        <h1 className="text-xl font-medium text-slate-300">Test Complete</h1>
      </div>

      <div className="flex flex-col items-center space-y-2 text-center">
        <p className="text-2xl text-slate-400">Your IQ:</p>
        <p className="text-9xl font-bold text-cyan-400 tracking-tighter">89</p>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-slate-100">
          Congratulations!
        </h2>
        <p className="text-lg text-slate-300">You scored above average!</p>
        <p className="text-sm font-semibold text-cyan-400 tracking-wider uppercase pt-2">
          '99th percentile thinker'
        </p>
      </div>

      <div className="w-full pt-4 space-y-6">
        <ProgressBar progress={100} />
        <div className="flex flex-col space-y-3">
          <Button onClick={onRetake} variant="primary">
            Retake Test
          </Button>
          <Button onClick={handleShare} variant="secondary">
            Share Results
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
