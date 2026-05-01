import Link from 'next/link';

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold">Tischly MVP</h1>
        <p className="mt-2 text-slate-600">Öffnen Sie den Tablet-Modus für einen Tisch.</p>
        <Link href="/table/T1" className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-white">Zu Tisch T1</Link>
      </div>
    </main>
  );
}
