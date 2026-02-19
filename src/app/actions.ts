'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const leadSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  whatsapp: z.string().min(10, { message: 'Please enter a valid WhatsApp number.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

export type LeadData = z.infer<typeof leadSchema>;

type ActionState = {
  success: boolean;
  errors?: {
    name?: string[];
    whatsapp?: string[];
    email?: string[];
    _form?: string[];
  };
};

export async function saveLead(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const data = {
    name: formData.get('name'),
    whatsapp: formData.get('whatsapp'),
    email: formData.get('email'),
  };

  const validation = leadSchema.safeParse(data);

  if (!validation.success) {
    return { success: false, errors: validation.error.flatten().fieldErrors };
  }

  try {
    await addDoc(collection(db, 'leads_quiz_tupperware'), {
      ...validation.data,
      createdAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error writing to Firestore: ', error);
    return { success: false, errors: { _form: ['An unexpected error occurred. Please try again.'] } };
  }
}
