'use client';

import { Progress } from '@/components/ui/progress';

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const value = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full">
      <p className="text-sm text-center text-primary font-medium mb-2">
        Question {current} of {total}
      </p>
      <Progress value={value} className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent" />
    </div>
  );
}
