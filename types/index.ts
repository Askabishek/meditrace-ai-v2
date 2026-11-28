export interface User {
  id: string;
  email: string;
  name: string;
  image?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  messages: Message[];
  createdAt: string;
}

export interface MedicalDocument {
  id: string;
  userId: string;
  fileName: string;
  fileType: string;
  fileUrl: string;
  extractedText?: string;
  uploadedAt: string;
}

export interface HealthContext {
  id: string;
  userId: string;
  key: string;
  value: string;
  source: string;
  createdAt: string;
}

export interface Reminder {
  id: string;
  userId: string;
  title: string;
  description?: string;
  scheduledAt: string;
  completed: boolean;
}

export interface AgentResponse {
  answer: string;
  agentUsed: string;
  sources?: string[];
  toolCallsMade?: number;
}

export interface OrchestratorInput {
  message: string;
  userId: string;
  conversationId?: string;
  documents?: MedicalDocument[];
}
