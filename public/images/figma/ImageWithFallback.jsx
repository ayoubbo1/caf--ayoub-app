import React, { useState } from 'react';

// Had l-image SVG ghadi t-ban mli l-image l-asliya t-kon fiha error
const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

const ImageWithFallback = ({ src, alt, className, style, ...rest }) => {
  const [didError, setDidError] = useState(false);

  const handleError = () => {
    setDidError(true);
  };

  // Ila t-tra error, n-tal3o div fiha l-fallback icon
  if (didError) {
    return (
      <div
        className={`inline-flex items-center justify-center bg-amber-50 border border-amber-100 rounded-lg overflow-hidden ${className || ''}`}
        style={{ minHeight: '100px', ...style }}
      >
        <div className="flex flex-col items-center gap-2 opacity-40">
          <img 
            src={ERROR_IMG_SRC} 
            alt="Error loading image icon" 
            className="w-12 h-12"
          />
          <span className="text-xs font-medium text-amber-900">Image non disponible</span>
        </div>
      </div>
    );
  }

  // L-image l-3adiya
  return (
    <img
      src={src}
      alt={alt}
      className={`${className || ''} transition-opacity duration-300`}
      style={style}
      onError={handleError}
      {...rest}
    />
  );
};

export default ImageWithFallback;