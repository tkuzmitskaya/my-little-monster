import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

type RouteParams = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    const comic = await prisma.comic.findUnique({
      where: { id },
      include: {
        panels: {
          orderBy: {
            order: 'asc',
          },
          select: {
            id: true,
            order: true,
            speaker: true,
            text: true,
            imageUrl: true,
          },
        },
      },
    });

    if (!comic) {
      return NextResponse.json(
        { message: 'Comic not found' },
        { status: 404 },
      );
    }

    return NextResponse.json(comic);
  } catch (error) {
    console.error('FETCH_COMIC_ERROR:', error);

    return NextResponse.json(
      {
        message: 'Failed to fetch comic',
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
