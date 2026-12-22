import { getPublicGallery } from '@/lib/content';
import GalleryView from './GalleryView';

export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
  const gallery = await getPublicGallery();
  return <GalleryView {...gallery} />;
}
