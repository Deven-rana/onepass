"use client";
type Props = {
  options: string[];
  active: string[];
  onToggle: (opt: string) => void;
};

export default function FilterChips({ options, active, onToggle }: Props) {
  return (
    <div className="mt-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] [-ms-overflow-style:none]">
      <style>{`.chips::-webkit-scrollbar{display:none}`}</style>
      <div className="chips flex gap-2">
        {options.map((opt) => {
          const isOn = active.includes(opt);
          return (
            <button
              key={opt}
              onClick={() => onToggle(opt)}
              className={`whitespace-nowrap rounded-2xl border px-3 py-2 text-sm ${
                isOn ? "bg-[#00C2C7] text-white border-[#00C2C7]" : "border-gray-200 text-gray-700"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
