import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const localUserId = searchParams.get('localUserId');

    if (!localUserId) {
      return NextResponse.json({
        comics: [],
      });
    }

    const comics = await prisma.comic.findMany({
      where: {
        localUserId,
      },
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

    const formattedComics = comics.map(comic => ({
      id: comic.id,
      title: comic.title,
      topic: comic.topic,
      tenses: comic.tenses,
      childAge: comic.childAge,
      createdAt: comic.createdAt.toISOString(),
      firstPanelImage: comic.panels[0]?.imageUrl || null,
    }));

    return NextResponse.json({
      comics: formattedComics,
    });
  } catch (error) {
    console.error('GET_MY_COMICS_ERROR:', error);

    return NextResponse.json(
      {
        message: 'Failed to fetch my comics',
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}