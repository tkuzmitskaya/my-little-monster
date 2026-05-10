'use client';

import { useRouter } from 'next/navigation';

type Comic = {
  id: string;
  title: string;
  topic: string;
  tenses: string;
  childAge: string;
  createdAt: string;
  firstPanelImage?: string | null;
};

type ComicCardProps = {
  comic: Comic;
  showAge?: boolean;
};

export default function ComicCard({ comic, showAge = false }: ComicCardProps) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/comics/${comic.id}`)}
      className="group relative overflow-hidden rounded-3xl border border-[#9B7FB8]/30 bg-white shadow-xl transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl text-left w-full cursor-pointer"
    >
      {/* {comic.firstPanelImage && (
        <div 
          className="absolute inset-0 opacity-70 bg-cover bg-center"
          style={{ 
            backgroundImage: `url(${comic.firstPanelImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 25%',
          }}
        />
      )} */}
      <div className="relative p-6">
        <h3 className="mb-3 text-2xl font-bold text-[#4A5F75] transition-colors group-hover:text-[#FF5C8D]">
          {comic.title}
        </h3>

        <div className="mb-4 space-y-2">
          <p className="text-sm text-[#4A5F75]/70">
            <span className="font-semibold">Topic:</span> {comic.topic}
          </p>
          {showAge && (
            <p className="text-sm text-[#4A5F75]/70">
              <span className="font-semibold">Age:</span> {comic.childAge}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {JSON.parse(comic.tenses).map((tense: string) => (
            <span
              key={tense}
              className="rounded-full bg-[#B195D4]/40 px-3 py-1 text-xs font-medium text-[#4A5F75]"
            >
              {tense}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
