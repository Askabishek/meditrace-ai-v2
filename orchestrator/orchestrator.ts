import { documentAgent } from '@/agents/document-agent';
import { healthContextAgent } from '@/agents/health-context-agent';
import { researchAgent } from '@/agents/research-agent';
import { reminderAgent } from '@/agents/reminder-agent';
import { OrchestratorInput, AgentResponse } from '@/types';

const classifyIntent = (message: string): string => {
  const msg = message.toLowerCase();
  if (msg.includes('report') || msg.includes('document') || msg.includes('lab') || msg.includes('prescription')) return 'document';
  if (msg.includes('reminder') || msg.includes('appointment') || msg.includes('medication')) return 'reminder';
  if (msg.includes('my') || msg.includes('history') || msg.includes('previous')) return 'context';
  return 'research';
};

export const orchestrate = async (input: OrchestratorInput): Promise<AgentResponse> => {
  const intent = classifyIntent(input.message);

  switch (intent) {
    case 'document':
      return await documentAgent(input.message, input.documents || []);
    case 'reminder':
      return await reminderAgent(input.message, []);
    case 'context':
      return await healthContextAgent(input.message, []);
    default:
      return await researchAgent(input.message);
  }
};
