import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

const Input: React.FC<Props> = ({ label, className, ...props }) => {
  return (
    <div>
      {label && <label className="block text-sm font-medium mb-1">{label}</label>}
      <input
        className={`w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-gray-200 ${className ?? ""}`}
        {...props}
      />
    </div>
  );
};

export default Input;
