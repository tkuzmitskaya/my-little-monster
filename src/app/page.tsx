import { cookies } from 'next/headers';

import { prisma } from '@/lib/prisma';

import ComicGeneratorForm from './components/ComicGeneratorForm';
import HeroImage from './components/HeroImage';
import NavigationButtons from './components/NavigationButtons';

async function getLatestComic(localUserId: string | undefined) {
  try {
    if (localUserId) {
      const userComic = await prisma.comic.findFirst({
        where: { 
          localUserId,
          panels: {
            some: {
              imageUrl: { not: null }
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        include: {
          panels: {
            orderBy: { order: 'asc' },
            select: {
              imageUrl: true,
            },
            take: 2,
          },
        },
      });

      if (userComic) {
        return {
          id: userComic.id,
          title: userComic.title,
          panels: userComic.panels,
        };
      }
    }

    const anyComic = await prisma.comic.findFirst({
      where: {
        panels: {
          some: {
            imageUrl: { not: null }
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      include: {
        panels: {
          orderBy: { order: 'asc' },
          select: {
            imageUrl: true,
          },
          take: 2,
        },
      },
    });

    if (!anyComic) return null;

    return {
      id: anyComic.id,
      title: anyComic.title,
      panels: anyComic.panels,
    };
  } catch (error) {
    console.error('Error fetching latest comic:', error);
    return null;
  }
}

export default async function Home() {
  const cookieStore = await cookies();
  const localUserId = cookieStore.get('localUserId')?.value;
  const latestComic = await getLatestComic(localUserId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4431bd] to-[#2a1b3d] px-4 py-8 sm:py-12">
      <main className="mx-auto max-w-4xl">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-6 text-6xl font-bold font-[family-name:var(--font-beachday)] sm:text-8xl">
            My little monsters
          </h1>

          <h2 className="mx-auto mb-6 max-w-2xl text-lg text-white/90 sm:text-xl">
            Create fun, engaging English comics tailored to your child&apos;s age and learning goals
          </h2>

          <HeroImage initialComic={latestComic} />
        </div>

        <NavigationButtons />

        <ComicGeneratorForm />
      </main>
    </div>
  );
}