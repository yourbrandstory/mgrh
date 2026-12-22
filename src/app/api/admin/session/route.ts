import { NextResponse } from 'next/server';
import { errorResponse, getAdminActor } from '@/lib/admin/server-api';

export async function GET() {
  try {
    const actor = await getAdminActor();
    return NextResponse.json({ user: { name: actor.name, role: actor.role } });
  } catch (error) {
    return errorResponse(error);
  }
}
