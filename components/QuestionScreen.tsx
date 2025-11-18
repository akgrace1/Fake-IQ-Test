
import React, { useState } from 'react';
import Logo from './Logo';
import ProgressBar from './ProgressBar';
import Button from './Button';

interface QuestionScreenProps {
  onComplete: () => void;
}

const questions = [
  {
    question: 'If you have 3 apples and you take away 2, how many apples do you have?',
    answers: [
      '2, because you took them.',
      'The concept of "apple" is a social construct.',
      'A delicious fruit salad in the making.',
      'Yes.',
    ],
  },
  {
    question: 'What is the primary function of a rubber chicken?',
    answers: [
      'To conduct advanced quantum physics experiments.',
      'A key ingredient in gourmet soups.',
      'Comedic timing and stress relief.',
      'To question the nature of its own existence.',
    ],
  },
  {
    question: 'Rearrange the letters in "O, O, T, T, Y, A, D" to spell a common English word.',
    answers: [
      'TOYBOAT',
      'TATTOOY',
      'DAYTOO',
      'TODAY',
    ],
  },
  {
    question: 'Which of the following is the best way to determine the flavor of a wall?',
    answers: [
      'Licking it, obviously.',
      'Asking it politely.',
      'Consulting a wall sommelier.',
      'Walls are flavorless on Tuesdays.',
    ],
  },
  {
    question: 'If a train leaves Chicago at 60 mph and another leaves New York at 70 mph, what is my favorite color?',
    answers: [
      'Blue. No, yellow!',
      'The Doppler effect.',
      'It depends on the train\'s cargo.',
      'Pterodactyl.',
    ],
  },
];

const QuestionScreen: React.FC<QuestionScreenProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="flex flex-col items-center justify-between p-8 space-y-6 min-h-[600px]">
      <div className="flex flex-col items-center space-y-4 text-center">
        <Logo />
        <h1 className="text-xl font-medium text-slate-300">IQ Test</h1>
      </div>
      
      <div className="w-full space-y-4">
        <div className="flex justify-between text-sm text-slate-400">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
        </div>
        <ProgressBar progress={progress} />
      </div>

      <div className="w-full text-center space-y-6">
        <h2 className="text-xl font-semibold text-slate-100 min-h-[84px] flex items-center justify-center">
            {currentQuestion.question}
        </h2>
        <div className="flex flex-col space-y-3">
            {currentQuestion.answers.map((answer, index) => (
                <button
                    key={index}
                    onClick={() => setSelectedAnswer(index)}
                    className={`w-full text-left p-4 rounded-xl transition-colors duration-200 border-2 ${
                        selectedAnswer === index
                        ? 'bg-cyan-500/20 border-cyan-500 text-white'
                        : 'bg-slate-700 border-slate-600 hover:bg-slate-600/50 text-slate-300'
                    }`}
                >
                    {answer}
                </button>
            ))}
        </div>
      </div>
      
      <div className="w-full pt-4">
        {currentQuestionIndex < questions.length - 1 ? (
          <Button onClick={handleNext} variant="primary" disabled={selectedAnswer === null}>
            Next Question
          </Button>
        ) : (
          <Button onClick={onComplete} variant="primary" disabled={selectedAnswer === null}>
            See Results
          </Button>
        )}
      </div>
    </div>
  );
};

export default QuestionScreen;
