import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

import { prisma } from '@/lib/prisma';

type ComicPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({ params }: ComicPageProps): Promise<Metadata> {
  const { id } = await params;
  
  const comic = await prisma.comic.findUnique({
    where: { id },
    include: {
      panels: {
        orderBy: { order: 'asc' },
        select: { imageUrl: true },
        take: 1,
      },
    },
  });

  if (!comic) {
    return {
      title: 'Comic Not Found',
    };
  }

  const tenses = JSON.parse(comic.tenses).join(', ');
  
  return {
    title: `${comic.title} - My Little Monsters`,
    description: `English comic about ${comic.topic} for ages ${comic.childAge}. Grammar: ${tenses}`,
    openGraph: {
      title: comic.title,
      description: `Learn English with fun comics! Topic: ${comic.topic}`,
      images: comic.panels[0]?.imageUrl ? [comic.panels[0].imageUrl] : [],
    },
  };
}

export default async function ComicPage({ params }: ComicPageProps) {
  const { id } = await params;
  const headersList = await headers();
  const referer = headersList.get('referer') || '';
  
  let backUrl = '/';
  let backText = 'Back to Home';
  
  if (referer.includes('/my-comics')) {
    backUrl = '/my-comics';
    backText = 'Back to List';
  } else if (referer.includes('/all-comics')) {
    backUrl = '/all-comics';
    backText = 'Back to List';
  }

  const comic = await prisma.comic.findUnique({
    where: { id },
    include: {
      panels: {
        orderBy: {
          order: 'asc',
        },
      },
    },
  });

  if (!comic) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#4431bd] to-[#2a1b3d] px-6 py-10">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-5xl font-bold text-white font-[family-name:var(--font-mulish)] sm:text-6xl">
            {comic.title}
          </h1>
          <Link
            href={backUrl}
            className="inline-flex rounded-xl bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] px-10 py-3 text-lg text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            {backText}
          </Link>
        </div>
        
        <div className="mb-8 rounded-3xl border border-[#8338EC]/20 bg-white p-6 shadow-xl">
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 text-sm font-medium text-black/70">
                Topic: {comic.topic}
              </p>
            </div>

            <span className="w-fit rounded-full bg-[#FFBE0B]/30 px-4 py-2 text-sm text-black">
              Age: {comic.childAge}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {JSON.parse(comic.tenses).map((tense: string) => (
              <span
                key={tense}
                className="rounded-full bg-[#8338EC]/20 px-3 py-1 text-sm font-medium text-black"
              >
                {tense}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {comic.panels.map((panel) => (
            <article
              key={panel.id}
              className="overflow-hidden rounded-3xl border border-[#8338EC]/20 bg-white shadow-xl"
            >
              {panel.imageUrl ? (
                <Image
                  src={panel.imageUrl}
                  alt={`${panel.speaker}: ${panel.text}`}
                  width={800}
                  height={800}
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <div className="flex aspect-square w-full items-center justify-center bg-[#3A86FF] text-6xl">
                  👾
                </div>
              )}

              <div className="p-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#FF006E] text-xl">
                    💬
                  </span>

                  <strong className="text-lg text-black">
                    {panel.speaker}
                  </strong>
                </div>

                <p className="rounded-2xl bg-[#FFBE0B]/20 p-4 text-lg leading-relaxed text-black">
                  {panel.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}