// Placeholder route: will expose NextAuth handlers for Google OAuth once auth is configured.
export async function GET() {
  return Response.json({ message: 'Authentication placeholder — not implemented.' }, { status: 501 });
}
export async function POST() {
  return Response.json({ message: 'Authentication placeholder — not implemented.' }, { status: 501 });
}
