import React, { useState } from 'react';

export default function ImagePreview({ children, src, alt = 'Preview' }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <span
            style={{
                position: 'relative',
                display: 'inline-block',
                borderBottom: '1px dashed var(--ifm-color-primary)',
                cursor: 'pointer',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
      {children}
            {isHovered && (
                <span
                    style={{
                        position: 'absolute',
                        bottom: '125%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 1000,
                        backgroundColor: 'var(--ifm-background-surface-color)',
                        padding: '6px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
                        border: '1px solid var(--ifm-color-emphasis-300)',
                        width: 'max-content',
                        maxWidth: '300px',
                        pointerEvents: 'none',
                    }}
                >
          <img
              src={src}
              alt={alt}
              style={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  borderRadius: '4px',
              }}
          />
        </span>
            )}
    </span>
    );
}