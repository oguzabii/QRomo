'use client';

import { getDictionary } from '@/lib/i18n';
import { useLocaleStore } from '@/store/useLocaleStore';
import { DashboardTile } from './DashboardTile';
import { LanguageSelector } from './LanguageSelector';

export function HomeDashboard({ tableId }: { tableId: string }) {
  const { language } = useLocaleStore();
  const dict = getDictionary(language);
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-6">
      <header className="rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">{dict.common.appName} • Tisch {tableId}</p>
        <h1 className="mt-2 text-3xl font-bold">{dict.home.title}</h1>
        <p className="mt-2 text-slate-600">{dict.home.subtitle}</p>
      </header>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <LanguageSelector />
      </section>

      <section className="grid grid-cols-2 gap-4">
        <DashboardTile title={dict.home.tiles.menu} href={`/table/${tableId}/menu`} />
        <DashboardTile title={dict.home.tiles.waiter} href={`/table/${tableId}/service`} />
        <DashboardTile title={dict.home.tiles.pay} href={`/table/${tableId}/payment`} />
        <DashboardTile title={dict.home.tiles.offers} href={`/table/${tableId}/offers`} />
        <DashboardTile title={dict.home.tiles.games} href={`/table/${tableId}/games`} />
        <DashboardTile title={dict.home.tiles.recommendation} href={`/table/${tableId}/menu`} />
      </section>
    </main>
  );
}
