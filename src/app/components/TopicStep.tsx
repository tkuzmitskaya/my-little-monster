interface TopicStepProps {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
}

export default function TopicStep({ value, onChange, onNext }: TopicStepProps) {
  return (
    <div>
      <div className="text-center mb-6">
        <span className="text-sm font-semibold text-[#FF5C8D] uppercase tracking-wide">
          Step 1 of 4
        </span>
        <h3 className="text-2xl font-bold text-[#4A5F75] mt-2 font-[family-name:var(--font-mulish)]">
          What topic interests you?
        </h3>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={(e) => {
          if (e.key === 'Enter' && value.trim()) {
            e.preventDefault();
            onNext();
          }
        }}
        placeholder="For example: animals, space, friendship, school"
        className="w-full px-5 py-4 text-lg rounded-xl border-2 border-[#9B7FB8]/40 focus:border-[#9333EA] focus:outline-none focus:ring-2 focus:ring-[#9333EA]/30 transition-all text-[#4A5F75] placeholder:text-[#4A5F75]/50"
      />
      {value.trim() && (
        <div className="flex items-center justify-end gap-10 mt-6">
          <button
            type="button"
            onClick={onNext}
            className="mt-4 bg-gradient-to-r from-[#FF5C8D] to-[#9333EA] text-white text-lg py-4 px-8 rounded-xl shadow-lg hover:bg-[#9333EA] hover:shadow-xl active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            Continue
          </button>
        </div>  
      )}
    </div>
  );
}
