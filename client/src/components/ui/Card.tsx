import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

const Card = ({ children, className = "" }: Props) => {
  return (
    <div
      className={`rounded-3xl border border-white/[0.08] bg-[#131418]/80 p-6 shadow-2xl backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
