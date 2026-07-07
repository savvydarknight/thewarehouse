import React from "react";

const ShimmerPlaceholder = ({ variant = "rect", className = "", children }) => {
  const shapeClasses =
    variant === "circle"
      ? "rounded-full"
      : variant === "text"
      ? "rounded-md"
      : "rounded-[10px]";

  return (
    <div
      className={`relative overflow-hidden bg-gray-300 ${shapeClasses} ${className}`}
    >
      <div
        className="shimmer-sh absolute inset-0 before:absolute before:inset-0 before:-translate-x-full before:bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.45),transparent)]"
        style={{
          animation: `shimmer 1.8s ease-in-out infinite`,
        }}
      ></div>
      {children}
    </div>
  );
};

export default ShimmerPlaceholder;
