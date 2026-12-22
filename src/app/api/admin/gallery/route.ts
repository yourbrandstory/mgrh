import { NextResponse } from 'next/server';
import {
  HttpError,
  assertStatusTransition,
  asId,
  asStatus,
  errorResponse,
  getAdminActor,
  logActivity,
  revalidateGallery,
  requireAdmin,
  service,
} from '@/lib/admin/server-api';

type GalleryTable = 'gallery_photos' | 'gallery_categories';

function asObject(value: unknown, message: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new HttpError(400, message);
  }
  return value as Record<string, unknown>;
}

function asText(value: unknown, message: string, required = true): string {
  if (typeof value !== 'string') throw new HttpError(400, message);
  const text = value.trim();
  if (required && !text) throw new HttpError(400, message);
  return text;
}

function asOrder(value: unknown): number {
  const order = Number(value);
  if (!Number.isInteger(order) || order < 0) throw new HttpError(400, 'Invalid photo order.');
  return order;
}

async function reorderRows(table: GalleryTable, order: unknown, actorId: string): Promise<void> {
  if (!Array.isArray(order)) throw new HttpError(400, 'No order was sent.');
  const ids = order.map(asId);
  if (new Set(ids).size !== ids.length) throw new HttpError(400, 'The order contains duplicate items.');

  const client = service();
  const { data: current, error: readError } = await client
    .from(table)
    .select('id')
    .order('sort_order', { ascending: true });
  if (readError) throw new HttpError(500, 'Could not load gallery order.');

  const existingIds = (current || []).map((row) => row.id as string);
  if (ids.length !== existingIds.length || ids.some((id) => !existingIds.includes(id))) {
    throw new HttpError(409, 'The gallery changed. Reload and try again.');
  }

  for (let index = 0; index < ids.length; index++) {
    const values =
      table === 'gallery_photos'
        ? { sort_order: index, updated_at: new Date().toISOString(), updated_by: actorId }
        : { sort_order: index, updated_at: new Date().toISOString() };
    const { error } = await client.from(table).update(values).eq('id', ids[index]);
    if (error) throw new HttpError(500, 'Could not save gallery order.');
  }
}

export async function GET() {
  try {
    await getAdminActor();
    const client = service();
    const [categoriesResult, photosResult, settingsResult] = await Promise.all([
      client.from('gallery_categories').select('*').order('sort_order', { ascending: true }),
      client.from('gallery_photos').select('*').order('sort_order', { ascending: true }),
      client.from('settings').select('editors_can_publish').eq('id', 1).maybeSingle(),
    ]);
    if (categoriesResult.error || photosResult.error || settingsResult.error) {
      throw new HttpError(500, 'Could not load Gallery. Check that the Gallery SQL setup is applied.');
    }

    const photos = photosResult.data || [];
    const categoryCounts = new Map<string, number>();
    photos.forEach((photo) => {
      categoryCounts.set(photo.category_id, (categoryCounts.get(photo.category_id) || 0) + 1);
    });

    const mediaIds = [...new Set(photos.map((photo) => photo.media_id).filter(Boolean))];
    let mediaRows: Record<string, unknown>[] = [];
    if (mediaIds.length) {
      const { data, error } = await client
        .from('media')
        .select('id, storage_path, width, height, crop')
        .in('id', mediaIds);
      if (error) throw new HttpError(500, 'Could not load Gallery photos.');
      mediaRows = (data || []) as Record<string, unknown>[];
    }
    const mediaById = new Map(mediaRows.map((media) => [media.id as string, media]));

    return NextResponse.json({
      categories: (categoriesResult.data || []).map((category) => ({
        ...category,
        photo_count: categoryCounts.get(category.id) || 0,
      })),
      photos: photos.map((photo) => ({
        ...photo,
        media: mediaById.get(photo.media_id) || null,
      })),
      editorsCanPublish: settingsResult.data?.editors_can_publish === true,
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const actor = await getAdminActor();
    const body = asObject(await request.json(), 'Invalid Gallery request.');

    if (body.kind === 'category') {
      requireAdmin(actor);
      const category = asObject(body.category, 'No category was sent.');
      const name = asText(category.name, 'Enter a category name.');
      const client = service();
      const { data: lastCategory, error: readError } = await client
        .from('gallery_categories')
        .select('sort_order')
        .order('sort_order', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (readError) throw new HttpError(500, 'Could not add the category.');

      const { data, error } = await client
        .from('gallery_categories')
        .insert({
          name,
          sort_order: (lastCategory?.sort_order ?? -1) + 1,
        })
        .select('id')
        .single();
      if (error) throw new HttpError(400, 'That category could not be added. Check for a duplicate name.');
      await logActivity(actor, 'Added', 'gallery_categories', data.id, name);
      revalidateGallery();
      return NextResponse.json({ ok: true, id: data.id });
    }

    if (body.kind !== 'photo') throw new HttpError(400, 'Unknown Gallery item.');
    const photo = asObject(body.photo, 'No photo was sent.');
    const categoryId = asId(photo.category_id);
    const mediaId = asId(photo.media_id);
    const title = asText(photo.title, 'Enter a photo title.');
    const caption = asText(photo.caption ?? '', 'Invalid caption.', false);
    const alt = asText(photo.alt ?? '', 'Invalid image description.', false);
    const status = asStatus(photo.status ?? 'draft');
    const sortOrder = asOrder(photo.sort_order ?? 0);

    await assertStatusTransition(actor, null, status);
    const client = service();
    const { data: category, error: categoryError } = await client
      .from('gallery_categories')
      .select('id')
      .eq('id', categoryId)
      .maybeSingle();
    if (categoryError) throw new HttpError(500, 'Could not verify the photo category.');
    if (!category) throw new HttpError(400, 'Choose an existing category.');

    const { data, error } = await client
      .from('gallery_photos')
      .insert({
        media_id: mediaId,
        category_id: categoryId,
        title,
        caption,
        alt,
        status,
        sort_order: sortOrder,
        updated_by: actor.id,
      })
      .select('id')
      .single();
    if (error) throw new HttpError(400, 'The photo could not be saved.');
    await logActivity(actor, status === 'published' ? 'Published' : 'Added', 'gallery_photos', data.id, title);
    revalidateGallery();
    return NextResponse.json({ ok: true, id: data.id });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const actor = await getAdminActor();
    const body = asObject(await request.json(), 'Invalid Gallery request.');
    const client = service();

    if (body.kind === 'photos' || body.kind === 'categories') {
      if (body.kind === 'categories') requireAdmin(actor);
      const table = body.kind === 'photos' ? 'gallery_photos' : 'gallery_categories';
      await reorderRows(table, body.order, actor.id);
      await logActivity(
        actor,
        'Reordered',
        table,
        null,
        body.kind === 'photos' ? 'Gallery photos' : 'Gallery categories',
      );
      revalidateGallery();
      return NextResponse.json({ ok: true });
    }

    const id = asId(body.id);
    const patch = asObject(body.patch, 'No changes were sent.');

    if (body.kind === 'category') {
      requireAdmin(actor);
      const name = asText(patch.name, 'Enter a category name.');
      const { data: current, error: readError } = await client
        .from('gallery_categories')
        .select('name')
        .eq('id', id)
        .maybeSingle();
      if (readError) throw new HttpError(500, 'Could not update the category.');
      if (!current) throw new HttpError(404, 'That category no longer exists.');

      const { error } = await client
        .from('gallery_categories')
        .update({ name, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw new HttpError(400, 'That category name is already in use.');
      await logActivity(actor, 'Updated', 'gallery_categories', id, name);
      revalidateGallery();
      return NextResponse.json({ ok: true });
    }

    if (body.kind !== 'photo') throw new HttpError(400, 'Unknown Gallery item.');
    const { data: current, error: readError } = await client
      .from('gallery_photos')
      .select('title, status')
      .eq('id', id)
      .maybeSingle();
    if (readError) throw new HttpError(500, 'Could not update the photo.');
    if (!current) throw new HttpError(404, 'That photo no longer exists.');

    const values: Record<string, unknown> = {};
    if ('title' in patch) values.title = asText(patch.title, 'Enter a photo title.');
    if ('caption' in patch) values.caption = asText(patch.caption, 'Invalid caption.', false);
    if ('alt' in patch) values.alt = asText(patch.alt, 'Invalid image description.', false);
    if ('category_id' in patch) {
      const categoryId = asId(patch.category_id);
      const { data: category, error } = await client
        .from('gallery_categories')
        .select('id')
        .eq('id', categoryId)
        .maybeSingle();
      if (error) throw new HttpError(500, 'Could not verify the photo category.');
      if (!category) throw new HttpError(400, 'Choose an existing category.');
      values.category_id = categoryId;
    }
    if ('media_id' in patch) values.media_id = asId(patch.media_id);
    const nextStatus = 'status' in patch ? asStatus(patch.status) : current.status;
    await assertStatusTransition(actor, current.status, nextStatus);
    if ('status' in patch) values.status = nextStatus;
    if (!Object.keys(values).length) throw new HttpError(400, 'No changes were sent.');

    values.updated_at = new Date().toISOString();
    values.updated_by = actor.id;
    const { error } = await client.from('gallery_photos').update(values).eq('id', id);
    if (error) throw new HttpError(400, 'The photo could not be updated.');

    const title = typeof values.title === 'string' ? values.title : current.title;
    const action =
      nextStatus !== current.status
        ? nextStatus === 'published'
          ? 'Published'
          : 'Hidden'
        : 'Updated';
    await logActivity(actor, action, 'gallery_photos', id, title);
    revalidateGallery();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const actor = await getAdminActor();
    requireAdmin(actor);
    const url = new URL(request.url);
    const kind = url.searchParams.get('kind');
    const id = asId(url.searchParams.get('id'));
    const client = service();

    if (kind === 'category') {
      const { data: category, error: readError } = await client
        .from('gallery_categories')
        .select('name')
        .eq('id', id)
        .maybeSingle();
      if (readError) throw new HttpError(500, 'Could not check the category.');
      if (!category) throw new HttpError(404, 'That category no longer exists.');

      const { count, error: countError } = await client
        .from('gallery_photos')
        .select('id', { count: 'exact', head: true })
        .eq('category_id', id);
      if (countError) throw new HttpError(500, 'Could not check whether the category is in use.');
      if (count) throw new HttpError(409, 'Move the photos out of this category before deleting it.');

      const { error } = await client.from('gallery_categories').delete().eq('id', id);
      if (error) throw new HttpError(400, 'The category could not be deleted.');
      await logActivity(actor, 'Deleted', 'gallery_categories', id, category.name);
    } else if (kind === 'photo') {
      const { data: photo, error: readError } = await client
        .from('gallery_photos')
        .select('title')
        .eq('id', id)
        .maybeSingle();
      if (readError) throw new HttpError(500, 'Could not load the photo.');
      if (!photo) throw new HttpError(404, 'That photo no longer exists.');

      const { error } = await client.from('gallery_photos').delete().eq('id', id);
      if (error) throw new HttpError(400, 'The photo could not be deleted.');
      await logActivity(actor, 'Deleted', 'gallery_photos', id, photo.title);
    } else {
      throw new HttpError(400, 'Unknown Gallery item.');
    }

    revalidateGallery();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
