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
    .describe("Um resumo das respostas e preferências do usuário no quiz."),
  engagementScore: z
    .number()
    .describe("Uma pontuação numérica representando o engajamento do usuário durante o quiz (ex: tempo gasto, número de respostas corretas, interações)."),
  discountCode: z
    .string()
    .describe("O código de cupom de desconto exclusivo gerado para o usuário."),
  baseCheckoutUrl: z
    .string()
    .url()
    .describe("A URL base da página de checkout, ex: https://tupperquiz.com/checkout"),
});
export type OptimizeCheckoutRedirectionInput = z.infer<typeof OptimizeCheckoutRedirectionInputSchema>;

const OptimizeCheckoutRedirectionOutputSchema = z.object({
  redirectUrl: z
    .string()
    .url()
    .describe("A URL completa para redirecionar o usuário, incluindo o código de desconto aplicado como um parâmetro de consulta."),
  analysis: z
    .string()
    .describe("Uma explicação da estratégia de redirecionamento escolhida, detalhando como as respostas do quiz e o engajamento informaram a decisão para maximizar a probabilidade de compra."),
});
export type OptimizeCheckoutRedirectionOutput = z.infer<typeof OptimizeCheckoutRedirectionOutputSchema>;

export async function optimizeCheckoutRedirection(input: OptimizeCheckoutRedirectionInput): Promise<OptimizeCheckoutRedirectionOutput> {
  return optimizedCheckoutRedirectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizedCheckoutRedirectionPrompt',
  input: {schema: OptimizeCheckoutRedirectionInputSchema},
  output: {schema: OptimizeCheckoutRedirectionOutputSchema},
  prompt: `Você é um assistente de IA projetado para otimizar o redirecionamento do usuário para uma página de checkout após ele completar um quiz e receber um cupom de desconto. Seu objetivo é gerar uma URL de redirecionamento personalizada que maximize a probabilidade de o usuário concluir a compra e fornecer uma análise de sua estratégia.

Com base nas seguintes informações:

Resumo do Quiz: {{{quizSummary}}}
Pontuação de Engajamento do Usuário: {{{engagementScore}}} (Pontuação mais alta indica maior engajamento)
Código de Desconto: {{{discountCode}}}
URL Base do Checkout: {{{baseCheckoutUrl}}}

Construa a 'redirectUrl' anexando o 'discountCode' como um parâmetro de consulta à 'baseCheckoutUrl'. Por exemplo, se a URL base for "https://example.com/checkout" e o código de desconto for "SAVE10", a URL de redirecionamento deverá ser "https://example.com/checkout?coupon=SAVE10".

Além disso, forneça uma 'analysis' explicando como o resumo do quiz e a pontuação de engajamento do usuário influenciaram a decisão de redirecioná-lo imediatamente com esta URL específica para maximizar sua probabilidade de compra. Considere se um usuário altamente engajado com preferências específicas deveria ser redirecionado de forma ligeiramente diferente (embora para esta tarefa, o formato da URL permaneça consistente, foque na justificativa).`,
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
      throw new Error('Falha ao gerar estratégia de redirecionamento.');
    }
    return output;
  }
);
