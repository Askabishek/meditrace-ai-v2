import { chat } from '@/lib/groq';
import { HealthContext, AgentResponse } from '@/types';

const SYSTEM_PROMPT = `You are a personal health context assistant.
Use the user's stored health information to give personalized, 
context-aware responses. Never diagnose. Always recommend doctors.`;

export const healthContextAgent = async (
  userMessage: string,
  context: HealthContext[]
): Promise<AgentResponse> => {
  const contextStr = context
    .map(c => `${c.key}: ${c.value}`)
    .join('\n');

  const prompt = `
User Question: ${userMessage}

User Health Context:
${contextStr || 'No context available yet.'}

Respond using this context.`;

  const answer = await chat(prompt, SYSTEM_PROMPT);

  return {
    answer: answer || 'Could not process health context.',
    agentUsed: 'health-context-agent',
    toolCallsMade: 1,
  };
};
