'use server';
/**
 * @fileOverview A Genkit flow for generating an optimized checkout redirection URL.
 *
 * - optimizeCheckoutRedirection - A function that generates a personalized checkout redirection URL based on quiz data and a discount code.
 * - OptimizeCheckoutRedirectionInput - The input type for the optimizeCheckoutRedirection function.
 * - OptimizeCheckoutRedirectionOutput - The return type for the optimizeCheckoutRedirection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeCheckoutRedirectionInputSchema = z.object({
  quizSummary: z
    .string()
    .describe('A summary of the user\'s quiz answers and preferences.'),
  engagementScore: z
    .number()
    .describe('A numerical score representing user engagement during the quiz (e.g., time taken, number of correct answers, interactions).'),
  discountCode: z
    .string()
    .describe('The unique discount coupon code generated for the user.'),
  baseCheckoutUrl: z
    .string()
    .url()
    .describe('The base URL for the checkout page, e.g., https://tupperquiz.com/checkout'),
});
export type OptimizeCheckoutRedirectionInput = z.infer<typeof OptimizeCheckoutRedirectionInputSchema>;

const OptimizeCheckoutRedirectionOutputSchema = z.object({
  redirectUrl: z
    .string()
    .url()
    .describe('The complete URL to redirect the user to, including the applied discount code as a query parameter.'),
  analysis: z
    .string()
    .describe('An explanation of the chosen redirection strategy, detailing how quiz answers and engagement informed the decision to maximize purchase likelihood.'),
});
export type OptimizeCheckoutRedirectionOutput = z.infer<typeof OptimizeCheckoutRedirectionOutputSchema>;

export async function optimizeCheckoutRedirection(input: OptimizeCheckoutRedirectionInput): Promise<OptimizeCheckoutRedirectionOutput> {
  return optimizedCheckoutRedirectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizedCheckoutRedirectionPrompt',
  input: {schema: OptimizeCheckoutRedirectionInputSchema},
  output: {schema: OptimizeCheckoutRedirectionOutputSchema},
  prompt: `You are an AI assistant designed to optimize user redirection to a checkout page after they complete a quiz and receive a discount coupon. Your goal is to generate a personalized redirection URL that maximizes the likelihood of the user completing a purchase, and to provide an analysis of your strategy.\n\nBased on the following information:\n\nQuiz Summary: {{{quizSummary}}}\nUser Engagement Score: {{{engagementScore}}} (Higher score indicates higher engagement)\nDiscount Code: {{{discountCode}}}\nBase Checkout URL: {{{baseCheckoutUrl}}}\n\nConstruct the 'redirectUrl' by appending the 'discountCode' as a query parameter to the 'baseCheckoutUrl'. For example, if the base URL is "https://example.com/checkout" and the discount code is "SAVE10", the redirect URL should be "https://example.com/checkout?coupon=SAVE10".\n\nAlso, provide an 'analysis' explaining how the user's quiz summary and engagement score influenced the decision to redirect them immediately with this specific URL to maximize their purchase likelihood. Consider if a highly engaged user with specific preferences should be redirected slightly differently (though for this task, the URL format remains consistent, focus on the rationale).`,
});

const optimizedCheckoutRedirectionFlow = ai.defineFlow(
  {
    name: 'optimizedCheckoutRedirectionFlow',
    inputSchema: OptimizeCheckoutRedirectionInputSchema,
    outputSchema: OptimizeCheckoutRedirectionOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate redirection strategy.');
    }
    return output;
  }
);
