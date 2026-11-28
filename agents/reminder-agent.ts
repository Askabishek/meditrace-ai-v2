import { chat } from '@/lib/groq';
import { Reminder, AgentResponse } from '@/types';

const SYSTEM_PROMPT = `You are a medical reminder assistant.
Help users set and manage medication reminders, appointments,
and follow-ups. Be clear and concise.`;

export const reminderAgent = async (
  userMessage: string,
  reminders: Reminder[]
): Promise<AgentResponse> => {
  const reminderStr = reminders
    .map(r => `${r.title} — ${r.scheduledAt}`)
    .join('\n');

  const prompt = `
User Request: ${userMessage}

Existing Reminders:
${reminderStr || 'No reminders yet.'}

Respond helpfully.`;

  const answer = await chat(prompt, SYSTEM_PROMPT);

  return {
    answer: answer || 'Could not process reminder.',
    agentUsed: 'reminder-agent',
    toolCallsMade: 1,
  };
};
