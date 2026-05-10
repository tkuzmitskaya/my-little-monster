'use client';

import { useRouter } from 'next/navigation';

export default function NavigationButtons() {
  const router = useRouter();

  return (
    <div className="mx-auto mb-8 flex max-w-md justify-center gap-8">
      <button
        onClick={() => router.push('/my-comics')}
        className="inline-flex rounded-xl bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] px-10 py-3 text-lg text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
      >
        Your Comics
      </button>
      <button
        onClick={() => router.push('/all-comics')}
        className="inline-flex rounded-xl bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] px-10 py-3 text-lg text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
      >
        All Comics
      </button>
    </div>
  );
}
