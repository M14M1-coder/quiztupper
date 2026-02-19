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
    .describe('The number of quiz questions to generate.'),
});
export type GenerateQuizQuestionsInput = z.infer<
  typeof GenerateQuizQuestionsInputSchema
>;

const QuizQuestionSchema = z.object({
  question: z.string().describe('The text of the quiz question.'),
  options: z
    .array(z.string())
    .length(4)
    .describe('An array of exactly four possible answers for the question.'),
  correctAnswer: z
    .string()
    .describe('The correct answer, which must be one of the options.'),
});

const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z
    .array(QuizQuestionSchema)
    .describe('An array of generated quiz questions.'),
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
  prompt: `You are an expert quiz question generator specializing in home organization and Tupperware products.

Generate {{{numberOfQuestions}}} multiple-choice questions. Each question must have exactly four unique options, and one of these options must be the correct answer. Ensure the correct answer is always present within the provided options.

Focus the questions on topics such as:
- Benefits of home organization (e.g., time-saving, stress reduction)
- Practical tips for organizing different areas of the home (kitchen, pantry, bedroom, etc.)
- Features and uses of various Tupperware products (e.g., storage containers, food prep tools, servingware)
- Eco-friendly aspects of Tupperware (e.g., reusability, durability)
- General knowledge about Tupperware's brand and history.

Make sure the questions are engaging and appropriate for a general audience.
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
