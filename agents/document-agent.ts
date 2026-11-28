import { chat } from '@/lib/groq';
import { MedicalDocument, AgentResponse } from '@/types';

const SYSTEM_PROMPT = `You are a medical document analysis expert. 
Analyze medical documents, extract key information, identify abnormal values, 
and explain findings in simple language. Never make definitive diagnoses.
Always recommend consulting a doctor.`;

export const documentAgent = async (
  userMessage: string,
  documents: MedicalDocument[]
): Promise<AgentResponse> => {
  const docContext = documents
    .map(d => `Document: ${d.fileName}\nContent: ${d.extractedText}`)
    .join('\n\n');

  const prompt = `
User Question: ${userMessage}

Available Medical Documents:
${docContext}

Analyze and respond clearly.`;

  const answer = await chat(prompt, SYSTEM_PROMPT);

  return {
    answer: answer || 'Could not analyze documents.',
    agentUsed: 'document-agent',
    sources: documents.map(d => d.fileName),
    toolCallsMade: 1,
  };
};
