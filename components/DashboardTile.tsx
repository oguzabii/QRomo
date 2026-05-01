import Link from 'next/link';

export function DashboardTile({ title, href }: { title: string; href: string }) {
  return (
    <Link href={href} className="rounded-2xl bg-white p-6 text-center text-lg font-semibold shadow-sm transition hover:shadow-md">
      {title}
    </Link>
  );
}
