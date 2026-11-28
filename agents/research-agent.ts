import { chat } from '@/lib/groq';
import { AgentResponse } from '@/types';

const SYSTEM_PROMPT = `You are a medical research assistant.
Provide evidence-based medical information clearly and simply.
Always cite that answers are general information, not medical advice.
Recommend consulting healthcare professionals.`;

export const researchAgent = async (
  userMessage: string
): Promise<AgentResponse> => {
  const prompt = `
Medical Question: ${userMessage}

Provide a clear, evidence-based response in simple language.`;

  const answer = await chat(prompt, SYSTEM_PROMPT);

  return {
    answer: answer || 'Could not retrieve research information.',
    agentUsed: 'research-agent',
    toolCallsMade: 1,
  };
};
