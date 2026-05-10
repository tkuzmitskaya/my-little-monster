import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const comics = await prisma.comic.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        title: true,
        topic: true,
        tenses: true,
        childAge: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ comics });
  } catch (error) {
    console.error('Error fetching comics:', error);
    return NextResponse.json({ comics: [] }, { status: 500 });
  }
}
