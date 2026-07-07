import React from "react";

/**
 * Cictehro Logo Component
 * - Pure SVG (no image files)
 * - Transparent background
 * - White text
 *
 * Usage:
 * <CictehroLogo size={64} className="mx-auto" />
 */
export default function CictehroLogo({ size = 52, className = "" }) {
  return (
    <>
      <div></div>
       <svg
         xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 159 52"
         width={size * (159 / 52)}
         height={size}
         className={className}
       >
         <text
           x="50%"
           y="65%"
           textAnchor="middle"
           fill="white"
           fontFamily="Inter, Arial, sans-serif"
           fontWeight="700"
           fontSize="32"
         >
           cictehro
         </text>
       </svg>
    </>
      );
}
