import GalleryAdmin from '@/components/admin/GalleryAdmin';

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const params = await searchParams;
  const tab = typeof params.tab === 'string' ? params.tab : 'photos';
  return <GalleryAdmin initialTab={tab} />;
}
