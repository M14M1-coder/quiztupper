'use client';

import { useState } from 'react';
import type { Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ProgressBar } from './ProgressBar';

interface QuestionScreenProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
}

export function QuestionScreen({ question, questionIndex, totalQuestions, onAnswer }: QuestionScreenProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    setTimeout(() => {
      onAnswer(option);
    }, 500);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <ProgressBar current={questionIndex + 1} total={totalQuestions} />
      <div className="mt-8 text-center">
        <h2 className="font-headline text-3xl md:text-4xl text-foreground mb-8">
          {question.question}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant="outline"
              size="lg"
              className={cn(
                'h-auto py-4 text-base whitespace-normal justify-start transition-all duration-300 transform hover:scale-105',
                'bg-card/50 border-2 border-primary/20 hover:bg-primary/20 hover:border-primary',
                selectedOption === option && 'scale-105 bg-primary/30 border-primary shadow-[0_0_20px] shadow-primary/50'
              )}
              onClick={() => handleOptionClick(option)}
              disabled={isAnswered}
            >
              <span className="mr-4 font-bold text-primary">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
