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
        panels: {
          orderBy: {
            order: 'asc',
          },
          select: {
            imageUrl: true,
          },
          take: 1,
        },
      },
    });

    const comicsWithFirstPanel = comics.map(comic => ({
      id: comic.id,
      title: comic.title,
      topic: comic.topic,
      tenses: comic.tenses,
      childAge: comic.childAge,
      createdAt: comic.createdAt.toISOString(),
      firstPanelImage: comic.panels[0]?.imageUrl || null,
    }));

    return NextResponse.json({ comics: comicsWithFirstPanel });
  } catch (error) {
    console.error('Error fetching comics:', error);
    return NextResponse.json({ comics: [] }, { status: 500 });
  }
}
