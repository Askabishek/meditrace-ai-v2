import { z } from 'zod';

export const ChatMessageSchema = z.object({
  message: z.string().min(1).max(2000),
  conversationId: z.string().optional(),
});

export const DocumentUploadSchema = z.object({
  fileName: z.string(),
  fileType: z.enum(['application/pdf', 'image/jpeg', 'image/png']),
  userId: z.string(),
});

export const ReminderSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  scheduledAt: z.string().datetime(),
  userId: z.string(),
});

export type ChatMessage = z.infer<typeof ChatMessageSchema>;
export type DocumentUpload = z.infer<typeof DocumentUploadSchema>;
export type Reminder = z.infer<typeof ReminderSchema>;
