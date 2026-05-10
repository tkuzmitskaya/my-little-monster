'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';

interface HeroImageProps {
  initialComic: {
    id: string;
    title: string;
    panels: { imageUrl: string | null }[];
  } | null;
}

export default function HeroImage({ initialComic }: HeroImageProps) {
  const router = useRouter();
  const [latestComic] = useState(initialComic);

  return (
    <>
      {latestComic && latestComic.panels.length > 0 && (
        <div 
          className="mx-auto max-w-2xl rounded-2xl overflow-hidden shadow-2xl cursor-pointer hover:shadow-3xl transition-shadow duration-300"
          onClick={() => router.push(`/comics/${latestComic.id}`)}
        >
          <div className="grid grid-cols-2 gap-0">
            {latestComic.panels.slice(0, 2).map((panel, index) => (
              <div key={index} className="aspect-square overflow-hidden">
                {panel.imageUrl ? (
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={panel.imageUrl}
                      alt={`${latestComic.title} - Panel ${index + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                      priority
                    />
                  </div>
                ) : (
                  <div className="w-full h-full bg-[#4A5F75] flex items-center justify-center text-6xl">
                    👾
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {(!latestComic || latestComic.panels.length === 0) && (
        <div className="mx-auto max-w-2xl rounded-2xl bg-[#4A5F75] p-6 shadow-2xl sm:p-8">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#B195D4] text-2xl sm:size-12">
                🐶
              </div>

              <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-[#9B7FB8] px-4 py-3 text-white">
                <p className="text-sm sm:text-base">
                  Yo Dawg Wassup?
                </p>
              </div>
            </div>

            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-[#FF5C8D] px-4 py-3 text-white">
                <p className="text-sm sm:text-base">
                  Nothing, Wassup with Mew?
                </p>
              </div>

              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#B195D4] text-2xl sm:size-12">
                🐱
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
