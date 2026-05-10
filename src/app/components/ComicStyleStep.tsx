type ComicStyle = 'superhero' | 'cartoon' | 'indie' | 'franco-belgian' | 'manga';

interface ComicStyleStepProps {
  selectedStyle: ComicStyle | '';
  onSelect: (style: ComicStyle) => void;
  onSubmit: () => void;
  onBack: () => void;
}

const styleOptions: { value: ComicStyle; label: string; description: string }[] = [
  {
    value: 'superhero',
    label: 'Superhero',
    description: 'Dynamic action-packed comic style',
  },
  {
    value: 'cartoon',
    label: 'Cartoon',
    description: 'Playful and funny comic style',
  },
  {
    value: 'indie',
    label: 'Indie',
    description: 'Modern graphic novel style',
  },
  {
    value: 'franco-belgian',
    label: 'Franco-Belgian',
    description: 'Classic European comic style',
  },
  {
    value: 'manga',
    label: 'Manga',
    description: 'Japanese manga-inspired style',
  },
];

export default function ComicStyleStep({ selectedStyle, onSelect, onSubmit, onBack }: ComicStyleStepProps) {
  return (
    <div>
      <div className="text-center mb-6">
        <span className="text-sm font-semibold text-[#FF5C8D] uppercase tracking-wide">
          Step 4 of 4
        </span>
        <h3 className="text-2xl font-bold text-[#4A5F75] mt-2 font-[family-name:var(--font-mulish)] ">
          Choose comic style
        </h3>
        <p className="text-sm text-[#4A5F75]/70 mt-1">Select visual style</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {styleOptions.map((style) => (
          <label
            key={style.value}
            className={`flex flex-col gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
              selectedStyle === style.value
                ? 'border-[#9333EA] bg-[#9333EA]/10'
                : 'border-[#9B7FB8]/40 hover:border-[#9333EA]/60'
            }`}
          >
            <input
              type="radio"
              name="comicStyle"
              value={style.value}
              checked={selectedStyle === style.value}
              onChange={(e) => onSelect(e.target.value as ComicStyle)}
              className="sr-only"
            />
            <span className="text-[#4A5F75] font-semibold text-lg  font-[family-name:var(--font-mulish)]">{style.label}</span>
            <span className="text-xs text-[#4A5F75]/70">{style.description}</span>
          </label>
        ))}
      </div>
      <div className="flex items-center justify-end gap-10 mt-6">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 font-medium text-[#4A5F75]/70 transition-colors hover:text-[#FF5C8D] cursor-pointer"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => {
            if (!selectedStyle) {
              onSelect(styleOptions[0].value);
            }
            onSubmit();
          }}
          className="bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] text-white text-lg py-4 px-8 rounded-xl shadow-lg hover:bg-[#9333EA] hover:shadow-xl active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          Generate Comic
        </button>
      </div>
    </div>
  );
}
