'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { saveLead, type LeadData } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Phone, User, Send } from 'lucide-react';
import { useEffect } from 'react';

interface LeadCaptureScreenProps {
  onSubmitSuccess: (data: LeadData) => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full font-bold animate-pulsate">
      {pending ? (
        'Enviando...'
      ) : (
        <>
          <Send className="mr-2 h-5 w-5" />
          Receber Meu Desconto!
        </>
      )}
    </Button>
  );
}

export function LeadCaptureScreen({ onSubmitSuccess }: LeadCaptureScreenProps) {
  const initialState = { success: false, errors: {} };
  const [state, formAction] = useFormState(saveLead, initialState);

  useEffect(() => {
    if (state.success) {
      // This is a bit of a workaround to get typed data back
      // In a real app, you might handle this differently
      const formData = new FormData();
      const name = (document.getElementById('name') as HTMLInputElement)?.value;
      const whatsapp = (document.getElementById('whatsapp') as HTMLInputElement)?.value;
      const email = (document.getElementById('email') as HTMLInputElement)?.value;
      if (name && whatsapp && email) {
        onSubmitSuccess({ name, whatsapp, email });
      }
    }
  }, [state.success, onSubmitSuccess]);

  return (
    <div className="w-full max-w-md mx-auto px-4 animate-in fade-in duration-1000">
      <div className="bg-card/30 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl p-8 text-center">
        <h2 className="font-headline text-3xl text-foreground mb-2">Quase lá!</h2>
        <p className="text-muted-foreground mb-6">
          Insira seus dados para revelar seu cupom de desconto exclusivo.
        </p>

        <form action={formAction} className="space-y-6 text-left">
          <div className="space-y-2">
            <Label htmlFor="name">Nome Completo</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input id="name" name="name" placeholder="ex: Maria da Silva" className="pl-10" required />
            </div>
            {state.errors?.name && <p className="text-sm text-red-500 mt-1">{state.errors.name[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input id="whatsapp" name="whatsapp" placeholder="+55 (XX) XXXXX-XXXX" className="pl-10" required />
            </div>
            {state.errors?.whatsapp && <p className="text-sm text-red-500 mt-1">{state.errors.whatsapp[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input id="email" name="email" type="email" placeholder="ex: maria@exemplo.com" className="pl-10" required />
            </div>
            {state.errors?.email && <p className="text-sm text-red-500 mt-1">{state.errors.email[0]}</p>}
          </div>
          
          {state.errors?._form && <p className="text-sm font-medium text-destructive">{state.errors._form[0]}</p>}

          <SubmitButton />
        </form>
      </div>
    </div>
  );
}
