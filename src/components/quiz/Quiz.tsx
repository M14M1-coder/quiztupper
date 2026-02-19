'use client';

import { useState, useEffect } from 'react';
import { generateQuizQuestions } from '@/ai/flows/generate-quiz-questions';
import type { Question } from '@/lib/types';
import type { LeadData } from '@/app/actions';
import { StartScreen } from './StartScreen';
import { QuestionScreen } from './QuestionScreen';
import { LeadCaptureScreen } from './LeadCaptureScreen';
import { DiscountScreen } from './DiscountScreen';
import { Skeleton } from '@/components/ui/skeleton';
import { AnimatePresence, motion } from 'framer-motion';

type QuizStep = 'start' | 'quiz' | 'lead' | 'discount';

export function Quiz() {
  const [step, setStep] = useState<QuizStep>('start');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [leadData, setLeadData] = useState<LeadData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateQuizQuestions({ numberOfQuestions: 8 })
      .then((data) => {
        setQuestions(data.questions);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load questions:', error);
        setLoading(false);
      });
  }, []);

  const handleStart = () => {
    if (questions.length > 0) {
      setStep('quiz');
    }
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStep('lead');
    }
  };

  const handleLeadSubmitSuccess = (data: LeadData) => {
    setLeadData(data);
    setStep('discount');
  };

  const renderContent = () => {
    const key = `${step}-${currentQuestionIndex}`;
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={key}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="w-full"
        >
          {(() => {
            switch (step) {
              case 'start':
                return <StartScreen onStart={handleStart} loading={loading} />;
              case 'quiz':
                if (questions.length > 0) {
                  return (
                    <QuestionScreen
                      question={questions[currentQuestionIndex]}
                      questionIndex={currentQuestionIndex}
                      totalQuestions={questions.length}
                      onAnswer={handleAnswer}
                    />
                  );
                }
                return <p>Nenhuma pergunta carregada.</p>;
              case 'lead':
                return <LeadCaptureScreen onSubmitSuccess={handleLeadSubmitSuccess} />;
              case 'discount':
                if (leadData) {
                  return <DiscountScreen leadData={leadData} answers={answers} />;
                }
                return <p>Carregando desconto...</p>;
              default:
                return <p>Ocorreu um erro desconhecido.</p>;
            }
          })()}
        </motion.div>
      </AnimatePresence>
    );
  };
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      {loading && step === 'start' ? (
        <div className="w-full max-w-2xl mx-auto text-center">
            <h1 className="font-headline text-5xl md:text-7xl text-foreground mb-4">
              Bem-vindo ao TupperQuiz!
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Descubra os produtos Tupperware perfeitos para o seu estilo de vida. Responda a algumas perguntas simples para obter recomendações personalizadas e um desconto especial!
            </p>
            <Skeleton className="h-12 w-48 mx-auto" />
        </div>
      ) : (
        renderContent()
      )}
    </div>
  );
}
