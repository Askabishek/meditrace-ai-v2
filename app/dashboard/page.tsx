import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/');

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Welcome, {session.user?.name}</h1>
        <p className="text-gray-600 mb-8">Your medical intelligence dashboard</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="/chat" className="bg-white p-6 rounded-xl shadow hover:shadow-md">
            <h2 className="text-xl font-semibold mb-2">💬 Chat</h2>
            <p className="text-gray-600">Ask medical questions</p>
          </a>
          <a href="/records" className="bg-white p-6 rounded-xl shadow hover:shadow-md">
            <h2 className="text-xl font-semibold mb-2">📄 Records</h2>
            <p className="text-gray-600">Upload medical documents</p>
          </a>
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-2">🔔 Reminders</h2>
            <p className="text-gray-600">Medication & appointments</p>
          </div>
        </div>
      </div>
    </main>
  );
}
