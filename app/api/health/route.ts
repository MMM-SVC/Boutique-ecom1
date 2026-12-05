import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

/** Sonde de supervision : vérifie que l'application répond et que la base est joignable. */
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: 'ok' });
  } catch {
    return NextResponse.json({ status: 'error' }, { status: 503 });
  }
}
