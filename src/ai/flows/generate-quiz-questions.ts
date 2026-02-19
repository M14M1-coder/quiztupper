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
    .default(8)
    .describe('O número de perguntas do quiz a serem geradas.'),
});
export type GenerateQuizQuestionsInput = z.infer<
  typeof GenerateQuizQuestionsInputSchema
>;

const QuizQuestionSchema = z.object({
  question: z.string().describe('O texto da pergunta do quiz.'),
  options: z
    .array(z.string())
    .length(5)
    .describe('Um array de exatamente cinco respostas possíveis para a pergunta.'),
  correctAnswer: z
    .string()
    .describe('A resposta correta, que deve ser uma das opções. Para perguntas de perfil, pode ser qualquer uma das opções.'),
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

Gere {{{numberOfQuestions}}} perguntas de múltipla escolha. Cada pergunta deve ter exatamente cinco opções únicas. Para perguntas baseadas em perfil ou preferência (onde não há uma resposta "correta"), a "correctAnswer" pode ser qualquer uma das opções. Para perguntas de conhecimento, garanta que a resposta correta esteja sempre presente entre as opções fornecidas.

Concentre as perguntas em tópicos como:
- Hábitos e frequência na cozinha. Exemplo: "Com que frequência você cozinha em casa?" com opções como "Todos os dias", "4 a 6 vezes por semana", "2 a 3 vezes por semana", "Apenas finais de semana", "Quase nunca".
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
