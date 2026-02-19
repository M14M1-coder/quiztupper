'use client';

import { useState } from 'react';
import type { Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { ProgressBar } from './ProgressBar';
import { ArrowRight } from 'lucide-react';

interface QuestionScreenProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
}

export function QuestionScreen({ question, questionIndex, totalQuestions, onAnswer }: QuestionScreenProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleNextClick = () => {
    if (selectedOption) {
      onAnswer(selectedOption);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <ProgressBar current={questionIndex + 1} total={totalQuestions} />
      <div className="mt-8 text-center">
        <h2 className="font-headline text-3xl md:text-4xl text-foreground mb-8">
          {question.question}
        </h2>

        <RadioGroup
          value={selectedOption ?? ''}
          onValueChange={setSelectedOption}
          className="grid grid-cols-1 gap-4 text-left"
        >
          {question.options.map((option, index) => (
            <Label
              key={index}
              htmlFor={`option-${index}`}
              className={cn(
                'flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 transform hover:scale-[1.02]',
                'bg-card/50 border-primary/20 hover:bg-primary/10 hover:border-primary/50',
                selectedOption === option && 'scale-[1.02] border-primary bg-primary/20 shadow-lg'
              )}
            >
              <RadioGroupItem value={option} id={`option-${index}`} className="h-6 w-6 border-2 border-primary" />
              <span className="ml-4 text-base flex-1">{option}</span>
            </Label>
          ))}
        </RadioGroup>

        <div className="mt-8">
          <Button
            size="lg"
            onClick={handleNextClick}
            disabled={!selectedOption}
            className="w-full md:w-auto font-bold group bg-gradient-to-r from-primary to-accent text-primary-foreground hover:from-primary/90 hover:to-accent/90"
          >
            Próxima Pergunta
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
