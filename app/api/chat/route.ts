import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { orchestrate } from '@/orchestrator/orchestrator';
import { ChatMessageSchema } from '@/lib/validations';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const userId = session.user.email ?? 'anonymous';

  const body = await req.json();
  const parsed = ChatMessageSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });

  const response = await orchestrate({
    message: parsed.data.message,
    userId: userId,
  });

  return NextResponse.json(response);
}
