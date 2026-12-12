import React from 'react';

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

/**
 * Geometric Kinetix Motors crest & metallic wordmark.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="32"
        height="24"
        viewBox="0 0 36 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 22L11.5 4H16.5L7 22H2Z"
          fill="#E8EAED"
        />
        <path
          d="M13 14.5L23.5 4H30L18.2 15.2L29.5 22H23.2L13 14.5Z"
          fill="#E8EAED"
        />
        <path
          d="M28.5 4H34L30.5 7.5H25L28.5 4Z"
          fill="#3B82F6"
        />
      </svg>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm sm:text-base font-semibold tracking-[0.26em] text-[#E8EAED]">
            KINETIX
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.38em] text-[#9CA3AF]">
            MOTORS
          </span>
        </div>
      )}
    </div>
  );
};
