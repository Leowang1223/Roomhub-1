import React from "react";

type Props = {
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
};

const MultiSelect: React.FC<Props> = ({ options, value, onChange }) => {
  const toggle = (opt: string) => {
    console.log("[DEBUG] 風格選擇被點擊:", opt);
    const active = value.includes(opt);
    onChange(active ? value.filter((v) => v !== opt) : [...value, opt]);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = value.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            className={`px-3 py-1 rounded-full border ${active ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-900 border-gray-300"} transition`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
};

export default MultiSelect;
