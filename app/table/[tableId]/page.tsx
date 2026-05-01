import { HomeDashboard } from '@/components/HomeDashboard';

export default async function TablePage({ params }: { params: Promise<{ tableId: string }> }) {
  const { tableId } = await params;
  return <HomeDashboard tableId={tableId} />;
}
