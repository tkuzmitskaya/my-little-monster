type AgeGroup = '5-6' | '7-8' | '9-10' | '11-12';

interface AgeStepProps {
  selectedAge: AgeGroup | '';
  onSelect: (age: AgeGroup) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export default function AgeStep({ selectedAge, onSelect, onSubmit, onBack }: AgeStepProps) {
  const ageGroups: AgeGroup[] = ['5-6', '7-8', '9-10', '11-12'];

  return (
    <div>
      <div className="text-center mb-6">
        <span className="text-sm font-semibold text-[#FF5C8D] uppercase tracking-wide">
          Step 3 of 4
        </span>
        <h3 className="text-2xl font-bold text-[#4A5F75] mt-2">
          What&apos;s the child&apos;s age?
        </h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {ageGroups.map((age) => (
          <label
            key={age}
            className={`flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
              selectedAge === age
                ? 'border-[#9333EA] bg-[#9333EA]/10'
                : 'border-[#9B7FB8]/40 hover:border-[#9333EA]/60'
            }`}
          >
            <input
              type="radio"
              name="ageGroup"
              value={age}
              checked={selectedAge === age}
              onChange={(e) => onSelect(e.target.value as AgeGroup)}
              className="sr-only"
            />
            <span className="text-[#4A5F75] font-semibold text-lg">
              {age}
            </span>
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
            if (!selectedAge) {
              onSelect(ageGroups[0]);
            }
            onSubmit();
          }}
          className="bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] text-white  text-lg py-4 px-8 rounded-xl shadow-lg hover:bg-[#9333EA] hover:shadow-xl active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
