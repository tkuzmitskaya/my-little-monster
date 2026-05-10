type Tense = 'Present Simple' | 'Present Continuous' | 'Past Simple' | 'Future Simple';

interface TensesStepProps {
  selectedTenses: Tense[];
  onToggle: (tense: Tense) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function TensesStep({ selectedTenses, onToggle, onNext, onBack }: TensesStepProps) {
  const tenseOptions: Tense[] = [
    'Present Simple',
    'Present Continuous',
    'Past Simple',
    'Future Simple',
  ];

  return (
    <div>
      <div className="text-center mb-6">
        <span className="text-sm font-semibold text-[#FF5C8D] uppercase tracking-wide">
          Step 2 of 4
        </span>
        <h3 className="text-2xl font-bold text-[#4A5F75] mt-2 font-[family-name:var(--font-mulish)] ">
          Choose grammar focus
        </h3>
        <p className="text-sm text-[#4A5F75]/70 mt-1">Select one or more</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {tenseOptions.map((tense) => (
          <label
            key={tense}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
              selectedTenses.includes(tense)
                ? 'border-[#9333EA] bg-[#9333EA]/10'
                : 'border-[#9B7FB8]/40 hover:border-[#9333EA]/60'
            }`}
          >
            <input
              type="checkbox"
              checked={selectedTenses.includes(tense)}
              onChange={() => onToggle(tense)}
              className="w-5 h-5 rounded border-2 border-[#9B7FB8]/40 text-[#9333EA] focus:ring-2 focus:ring-[#9333EA]/30 focus:ring-offset-0 cursor-pointer"
            />
            <span className="text-[#4A5F75] font-medium">{tense}</span>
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
            if (selectedTenses.length === 0) {
              onToggle(tenseOptions[0]);
            }
            onNext();
          }}
          className="bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] text-white text-lg py-4 px-8 rounded-xl shadow-lg hover:bg-[#9333EA] hover:shadow-xl active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
