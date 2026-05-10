'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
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

export default function AllComicsPage() {
  const [comics, setComics] = useState<Comic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/all-comics')
      .then((res) => res.json())
      .then((data) => {
        setComics(data.comics || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching comics:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#4431bd] to-[#2a1b3d] px-4 py-8 sm:py-12">
        <main className="mx-auto max-w-4xl">
          <div className="flex items-center justify-center py-12">
            <div className="size-16 animate-spin rounded-full border-4 border-white border-t-transparent" />
          </div>
        </main>
      </div>
    );
  }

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
