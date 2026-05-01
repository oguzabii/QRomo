const sections = ['orders', 'menu', 'offers', 'tables', 'analytics'];

export default function AdminPage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Admin Panel</h1>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {sections.map((section) => (
          <li key={section} className="rounded-lg bg-white p-4 shadow-sm">{section}</li>
        ))}
      </ul>
    </main>
  );
}
