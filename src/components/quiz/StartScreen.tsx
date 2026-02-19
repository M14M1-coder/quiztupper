import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
  loading: boolean;
}

export function StartScreen({ onStart, loading }: StartScreenProps) {
  return (
    <div className="text-center animate-in fade-in duration-1000">
      <h1 className="font-headline text-5xl md:text-7xl text-foreground mb-4">
        Welcome to TupperQuiz!
      </h1>
      <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
        Discover the perfect Tupperware products for your lifestyle. Answer a few simple questions to get personalized recommendations and a special discount!
      </p>
      <Button
        size="lg"
        onClick={onStart}
        disabled={loading}
        className="font-bold text-lg animate-pulsate"
      >
        {loading ? (
          'Loading Questions...'
        ) : (
          <>
            <Sparkles className="mr-2 h-5 w-5" />
            Start the Quiz
          </>
        )}
      </Button>
    </div>
  );
}
