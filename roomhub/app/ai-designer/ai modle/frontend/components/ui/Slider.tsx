import React from "react";

type SliderProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
};

const Slider: React.FC<SliderProps> = ({ value, onChange, min = 0, max = 100, step = 1 }) => {
  return (
    <input
      type="range"
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(e) => {
        console.log("[DEBUG] 預算滑桿變更:", e.target.value);
        onChange(Number(e.target.value));
      }}
      className="w-full accent-gray-900"
    />
  );
};

export default Slider;
