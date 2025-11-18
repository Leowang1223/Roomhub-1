import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button: React.FC<Props> = ({ className, children, ...props }) => {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-md bg-gray-900 text-white px-4 py-2 hover:bg-black disabled:opacity-50 ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
