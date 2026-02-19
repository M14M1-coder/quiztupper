'use client';

import { useState, useEffect } from 'react';
import type { LeadData } from '@/app/actions';
import { optimizeCheckoutRedirection } from '@/ai/flows/optimized-checkout-redirection';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { PartyPopper, Tag, ArrowRight, Copy, Check } from 'lucide-react';

interface DiscountScreenProps {
  leadData: LeadData;
  answers: string[];
}

export function DiscountScreen({ leadData, answers }: DiscountScreenProps) {
  const [discountCode, setDiscountCode] = useState('');
  const [redirectUrl, setRedirectUrl] = useState('');
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const code = `ORGANIZA${Math.floor(10 + Math.random() * 90)}`;
    setDiscountCode(code);

    const quizSummary = `User '${leadData.name}' completed the quiz. Answers: ${answers.join(', ')}.`;
    const engagementScore = 100 - (answers.length * 5); // Placeholder score

    optimizeCheckoutRedirection({
      quizSummary,
      engagementScore,
      discountCode: code,
      baseCheckoutUrl: 'https://tupperquiz.com/checkout', // Placeholder URL
    })
      .then((result) => {
        setRedirectUrl(result.redirectUrl);
      })
      .catch((error) => {
        console.error('AI redirection error:', error);
        setRedirectUrl(`https://tupperquiz.com/checkout?coupon=${code}`);
      });

  }, [leadData, answers]);

  useEffect(() => {
    if (timeLeft === 0) return;
    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timeLeft]);
  
  const handleRedirect = () => {
    if (!redirectUrl) return;
    setIsRedirecting(true);
    window.location.href = redirectUrl;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(discountCode).then(() => {
      setCopied(true);
      toast({
        title: "Copiado!",
        description: "Código de desconto copiado para a área de transferência.",
      });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeProgress = (timeLeft / (15 * 60)) * 100;

  return (
    <div className="w-full max-w-md mx-auto px-4 animate-in fade-in zoom-in-95 duration-700">
      <div className="bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 shadow-2xl p-8 text-center">
        <PartyPopper className="h-16 w-16 text-primary mx-auto mb-4" />
        <h2 className="font-headline text-3xl text-foreground mb-2">Parabéns, {leadData.name.split(' ')[0]}!</h2>
        <p className="text-muted-foreground mb-6">Você desbloqueou um desconto exclusivo. Use-o no checkout!</p>

        <div className="relative bg-primary/10 border-2 border-dashed border-primary/50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-center gap-2">
            <Tag className="h-6 w-6 text-primary" />
            <span className="text-2xl font-bold text-primary tracking-widest">{discountCode}</span>
          </div>
          <Button variant="ghost" size="icon" className="absolute top-1/2 -translate-y-1/2 right-2 h-8 w-8" onClick={handleCopy}>
            {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
          </Button>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-foreground mb-2">Seu cupom expira em:</p>
          <div className="text-2xl font-mono font-bold text-accent mb-2">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <Progress value={timeProgress} className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-accent [&>div]:to-primary/70" />
        </div>

        <Button
          size="lg"
          onClick={handleRedirect}
          disabled={isRedirecting || !redirectUrl}
          className="w-full font-bold animate-pulsate"
        >
          {isRedirecting ? 'Redirecionando...' : 'Resgatar Meu Desconto Agora'}
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
