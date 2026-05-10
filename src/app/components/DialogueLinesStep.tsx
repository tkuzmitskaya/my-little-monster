interface DialogueLinesStepProps {
  value: number;
  onChange: (value: number) => void;
  onNext: () => void;
}

export default function DialogueLinesStep({ value, onChange, onNext }: DialogueLinesStepProps) {
  return (
    <div>
      <div className="text-center mb-6">
        <span className="text-sm font-semibold text-[#FF5C8D] uppercase tracking-wide">
          Step 2 of 4
        </span>
        <h3 className="text-2xl font-bold text-[#4A5F75] mt-2">
          How long should the dialogue be?
        </h3>
      </div>
      <div className="mb-4">
        <div className="text-center mb-4">
          <span className="text-4xl font-bold text-[#FF5C8D]">
            {value}
          </span>
          <span className="text-lg text-[#4A5F75]/70 ml-2">lines</span>
        </div>
        <input
          type="range"
          min="4"
          max="20"
          step="2"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-[#B195D4]/40 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#FF5C8D] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#FF5C8D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-lg"
        />
        <div className="flex justify-between text-sm text-[#4A5F75]/70 mt-2">
          <span>Short (4)</span>
          <span>Long (20)</span>
        </div>
      </div>
      <button
        type="button"
        onClick={onNext}
        className="w-full bg-[#FF5C8D] text-white font-bold text-lg py-4 px-8 rounded-xl shadow-lg hover:bg-[#9333EA] hover:shadow-xl active:scale-[0.98] transition-all duration-200"
      >
        Continue
      </button>
    </div>
  );
}
