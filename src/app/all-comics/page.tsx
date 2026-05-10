import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ComicCard from '@/app/components/ComicCard';

type Comic = {
  id: string;
  title: string;
  topic: string;
  tenses: string;
  childAge: string;
  createdAt: string;
  firstPanelImage: string | null;
};

async function getAllComics(): Promise<Comic[]> {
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

    return comics.map(comic => ({
      id: comic.id,
      title: comic.title,
      topic: comic.topic,
      tenses: comic.tenses,
      childAge: comic.childAge,
      createdAt: comic.createdAt.toISOString(),
      firstPanelImage: comic.panels[0]?.imageUrl || null,
    }));
  } catch (error) {
    console.error('Error fetching comics:', error);
    return [];
  }
}

export default async function AllComicsPage() {
  const comics = await getAllComics();

  // Group comics by age
  const comicsByAge = comics.reduce(
    (acc: Record<string, Comic[]>, comic: Comic) => {
      const age = comic.childAge;
      if (!acc[age]) {
        acc[age] = [];
      }
      acc[age].push(comic);
      return acc;
    },
    {}
  );

  const sortedAges = Object.keys(comicsByAge).sort();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4431bd] to-[#2a1b3d] px-4 py-8 sm:py-12">
      <main className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-5xl font-bold text-white font-[family-name:var(--font-mulish)] sm:text-6xl">
            All Comics
          </h1>
          <Link
            href="/"
            className="inline-flex rounded-xl bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] px-10 py-3 text-lg text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
          >
            Back to Home
          </Link>
        </div>

        {comics.length === 0 ? (
          <div className="rounded-3xl border border-[#9B7FB8]/30 bg-white p-8 text-center shadow-xl">
            <h2 className="mb-4 text-3xl font-bold text-[#4A5F75]">
              No Comics Yet
            </h2>
            <p className="mb-6 text-[#4A5F75]/70">
              No comics have been created yet. Be the first to create one!
            </p>
            <Link
              href="/"
              className="inline-flex rounded-xl bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] px-6 py-3 text-lg font-bold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
            >
              Create Comic
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {sortedAges.map((age) => (
              <div key={age}>
                <h2 className="mb-4 text-3xl font-bold text-white font-[family-name:var(--font-mulish)]">
                  Age: {age}
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {comicsByAge[age].map((comic) => (
                    <ComicCard key={comic.id} comic={comic} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
