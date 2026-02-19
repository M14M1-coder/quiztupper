'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating quiz questions related to home organization and Tupperware products.
 *
 * - generateQuizQuestions - A function that handles the generation of quiz questions.
 * - GenerateQuizQuestionsInput - The input type for the generateQuizQuestions function.
 * - GenerateQuizQuestionsOutput - The return type for the generateQuizQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizQuestionsInputSchema = z.object({
  numberOfQuestions: z
    .number()
    .int()
    .min(1)
    .default(5)
    .describe('O número de perguntas do quiz a serem geradas.'),
});
export type GenerateQuizQuestionsInput = z.infer<
  typeof GenerateQuizQuestionsInputSchema
>;

const QuizQuestionSchema = z.object({
  question: z.string().describe('O texto da pergunta do quiz.'),
  options: z
    .array(z.string())
    .length(4)
    .describe('Um array de exatamente quatro respostas possíveis para a pergunta.'),
  correctAnswer: z
    .string()
    .describe('A resposta correta, que deve ser uma das opções.'),
});

const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z
    .array(QuizQuestionSchema)
    .describe('Um array de perguntas de quiz geradas.'),
});
export type GenerateQuizQuestionsOutput = z.infer<
  typeof GenerateQuizQuestionsOutputSchema
>;

export async function generateQuizQuestions(
  input: GenerateQuizQuestionsInput
): Promise<GenerateQuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const generateQuizQuestionsPrompt = ai.definePrompt({
  name: 'generateQuizQuestionsPrompt',
  input: {schema: GenerateQuizQuestionsInputSchema},
  output: {schema: GenerateQuizQuestionsOutputSchema},
  prompt: `Você é um gerador de perguntas de quiz especialista em organização doméstica e produtos Tupperware.

Gere {{{numberOfQuestions}}} perguntas de múltipla escolha. Cada pergunta deve ter exatamente quatro opções únicas, e uma dessas opções deve ser a resposta correta. Garanta que a resposta correta esteja sempre presente entre as opções fornecidas.

Concentre as perguntas em tópicos como:
- Benefícios da organização doméstica (ex: economia de tempo, redução de estresse)
- Dicas práticas para organizar diferentes áreas da casa (cozinha, despensa, quarto, etc.)
- Características e usos de vários produtos Tupperware (ex: potes de armazenamento, ferramentas de preparação de alimentos, utensílios para servir)
- Aspectos ecológicos da Tupperware (ex: reutilização, durabilidade)
- Conhecimento geral sobre a marca e história da Tupperware.

Certifique-se de que as perguntas sejam envolventes e apropriadas para um público em geral.
`,
});

const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async input => {
    const {output} = await generateQuizQuestionsPrompt(input);
    return output!;
  }
);
