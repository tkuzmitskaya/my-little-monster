'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';

import { getLocalUserId } from '@/lib/local-user';

import AgeStep from './AgeStep';
import ComicStyleStep from './ComicStyleStep';
import TensesStep from './TensesStep';
import Toast from './Toast';
import TopicStep from './TopicStep';

type Tense = 'Present Simple' | 'Present Continuous' | 'Past Simple' | 'Future Simple';
type AgeGroup = '5-6' | '7-8' | '9-10' | '11-12';
type ComicStyle = 'superhero' | 'cartoon' | 'indie' | 'franco-belgian' | 'manga';

const PANELS_COUNT = 4;

interface FormData {
  topic: string;
  comicStyle: ComicStyle | '';
  tenses: Tense[];
  ageGroup: AgeGroup | '';
}

type ComicPanel = {
  imageUrl: string | null;
};

interface ComicGeneratorFormProps {
  onComicGenerated?: (comic: { id: string; title: string; panels: ComicPanel[] }) => void;
}

export default function ComicGeneratorForm({ onComicGenerated }: ComicGeneratorFormProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    topic: '',
    comicStyle: '',
    tenses: [],
    ageGroup: '',
  });
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedComicId, setGeneratedComicId] = useState<string | null>(null);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const totalSteps = 4;

  const scrollToStep = (step: number) => {
    slideRefs.current[step]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
    setTimeout(() => scrollToStep(step), 100);
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      goToStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      goToStep(currentStep - 1);
    }
  };

  const handleTenseToggle = (tense: Tense) => {
    setFormData((prev) => ({
      ...prev,
      tenses: prev.tenses.includes(tense)
        ? prev.tenses.filter((selectedTense) => selectedTense !== tense)
        : [...prev.tenses, tense],
    }));
  };

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      setGeneratedComicId(null);

      const localUserId = getLocalUserId();

      if (!localUserId) {
        throw new Error('Cannot create local user id');
      }

      const response = await fetch('/api/generate-dialogue', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic: formData.topic,
          linesCount: PANELS_COUNT * 2,
          tenses: formData.tenses,
          childAge: formData.ageGroup,
          comicStyle: formData.comicStyle,
          localUserId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Failed to generate comic');
      }

      setGeneratedComicId(data.id);
      
      if (onComicGenerated && data.id && data.panels) {
        onComicGenerated({
          id: data.id,
          title: data.title,
          panels: data.panels,
        });
      }

      setToast({
        message: data.cached ? 'Comic loaded from cache ✨' : 'Comic generated successfully! 🎉',
        type: 'success',
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong. Please try again.';

      setToast({
        message,
        type: 'error',
      });

      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading && (
        <div className="mb-8 rounded-3xl border border-[#9B7FB8]/30 bg-white p-6 shadow-xl sm:p-8">
          <div className="flex flex-col items-center justify-center py-12">
            <div className="mb-4 size-16 animate-spin rounded-full border-4 border-[#FF5C8D] border-t-transparent" />

            <p className="text-xl font-semibold text-[#4A5F75] font-[family-name:var(--font-mulish)] ">
              Generating your comic...
            </p>

            <p className="mt-2 text-sm text-[#4A5F75]/70 font-[family-name:var(--font-mulish)] ">
              We are creating the story and pictures
            </p>
          </div>
        </div>
      )}

      {generatedComicId && !isLoading && (
        <div className="mb-8 rounded-3xl border border-[#9B7FB8]/30 bg-white p-6 text-center shadow-xl sm:p-8">
          <h3 className="mb-3 text-3xl font-bold text-[#4A5F75] font-[family-name:var(--font-mulish)] ">
            Your Comic is Ready!
          </h3>

          <p className="mb-6 text-[#4A5F75]/70">
            Open it as a comic page and check all generated panels.
          </p>

          <button
            onClick={() => router.push(`/comics/${generatedComicId}`)}
            className="inline-flex rounded-xl bg-[#FF5C8D] px-6 py-3 text-lg font-bold text-white shadow-lg transition-all duration-200 hover:bg-[#9333EA] hover:shadow-xl active:scale-[0.98]"
          >
            Open comic
          </button>
        </div>
      )}

      {!isLoading && !generatedComicId && (
        <div className="mb-8 rounded-3xl border border-[#9B7FB8]/30 bg-white p-6 shadow-xl sm:p-8">
          <div className="space-y-6">
            <div className="mb-8 flex justify-center gap-2">
              {[0, 1, 2, 3].map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => goToStep(step)}
                  className={`h-2 rounded-full transition-all ${
                    step === currentStep
                      ? 'w-8 bg-[#FF5C8D]'
                      : step < currentStep
                        ? 'w-2 bg-[#FF5C8D]/50'
                        : 'w-2 bg-[#9B7FB8]/40'
                  }`}
                  aria-label={`Go to step ${step + 1}`}
                />
              ))}
            </div>

            <div className="overflow-hidden">
              <div>
                <div
                  ref={(element) => {
                    slideRefs.current[0] = element;
                  }}
                  className={`transition-opacity duration-300 ${
                    currentStep === 0 ? 'opacity-100' : 'hidden'
                  }`}
                >
                  <TopicStep
                    value={formData.topic}
                    onChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        topic: value,
                      }))
                    }
                    onNext={handleNext}
                  />
                </div>

                <div
                  ref={(element) => {
                    slideRefs.current[1] = element;
                  }}
                  className={`transition-opacity duration-300 ${
                    currentStep === 1 ? 'opacity-100' : 'hidden'
                  }`}
                >
                  <TensesStep
                    selectedTenses={formData.tenses}
                    onToggle={handleTenseToggle}
                    onNext={handleNext}
                    onBack={handleBack}
                  />
                </div>

                <div
                  ref={(element) => {
                    slideRefs.current[2] = element;
                  }}
                  className={`transition-opacity duration-300 ${
                    currentStep === 2 ? 'opacity-100' : 'hidden'
                  }`}
                >
                  <AgeStep
                    selectedAge={formData.ageGroup}
                    onSelect={(age) =>
                      setFormData((prev) => ({
                        ...prev,
                        ageGroup: age,
                      }))
                    }
                    onSubmit={handleNext}
                    onBack={handleBack}
                  />
                </div>

                <div
                  ref={(element) => {
                    slideRefs.current[3] = element;
                  }}
                  className={`transition-opacity duration-300 ${
                    currentStep === 3 ? 'opacity-100' : 'hidden'
                  }`}
                >
                  <ComicStyleStep
                    selectedStyle={formData.comicStyle}
                    onSelect={(style) =>
                      setFormData((prev) => ({
                        ...prev,
                        comicStyle: style,
                      }))
                    }
                    onSubmit={handleSubmit}
                    onBack={handleBack}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}
