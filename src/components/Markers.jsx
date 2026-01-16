import React from 'react';
import { getCanvasRect } from '../utils/canvasUtils';

/**
 * Markers - Renders comment markers over the canvas
 * @param {Array} comments - Array of comment objects with x, y coordinates
 * @param {String} selectedId - ID of the currently selected comment (or null)
 */
const Markers = ({ comments, selectedId }) => {
  // Get canvas position and dimensions
  const canvasRect = getCanvasRect();

  if (!canvasRect) {
    return null;
  }

  return (
    <div style={styles.container}>
      {comments.map(comment => {
        // Calculate absolute position relative to canvas
        const left = canvasRect.left + comment.x - 8;
        const top = canvasRect.top + comment.y - 8;
        const isSelected = comment.id === selectedId;

        return (
          <div
            key={comment.id}
            data-marker
            style={{
              ...styles.marker,
              ...(isSelected ? styles.markerSelected : {}),
              left: `${left}px`,
              top: `${top}px`
            }}
            title={comment.text}
          >
            {isSelected && <div style={styles.pulseRing} />}
          </div>
        );
      })}
    </div>
  );
};

// Minimal inline styles
const styles = {
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 1000
  },
  marker: {
    position: 'absolute',
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
    border: '3px solid #fff',
    cursor: 'pointer',
    pointerEvents: 'auto',
    boxShadow: '0 4px 12px rgba(20, 184, 166, 0.5), 0 0 0 0 rgba(20, 184, 166, 0.4)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    animation: 'markerAppear 0.5s ease-out',
    zIndex: 1000
  },
  markerSelected: {
    background: 'linear-gradient(135deg, #059669, #0d9488)',
    transform: 'scale(1.5)',
    zIndex: 1001,
    boxShadow: '0 6px 20px rgba(5, 150, 105, 0.7), 0 0 0 0 rgba(5, 150, 105, 0.4)',
    animation: 'markerPulse 2s ease-in-out infinite',
    border: '3px solid #ecfdf5'
  },
  pulseRing: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    border: '2px solid rgba(5, 150, 105, 0.6)',
    animation: 'pulseRing 2s ease-out infinite',
    pointerEvents: 'none'
  }
};

// Inject CSS animations for markers
if (typeof document !== 'undefined') {
  const styleId = 'markers-animations';
  if (!document.getElementById(styleId)) {
    const styleSheet = document.createElement('style');
    styleSheet.id = styleId;
    styleSheet.textContent = `
      @keyframes markerAppear {
        from {
          opacity: 0;
          transform: scale(0);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      @keyframes markerPulse {
        0%, 100% {
          box-shadow: 0 6px 20px rgba(5, 150, 105, 0.7), 0 0 0 0 rgba(5, 150, 105, 0.4);
        }
        50% {
          box-shadow: 0 6px 20px rgba(5, 150, 105, 0.7), 0 0 0 10px rgba(5, 150, 105, 0);
        }
      }
      @keyframes pulseRing {
        0% {
          transform: translate(-50%, -50%) scale(0.8);
          opacity: 1;
        }
        100% {
          transform: translate(-50%, -50%) scale(2.2);
          opacity: 0;
        }
      }
      [data-marker]:hover {
        transform: scale(1.3) !important;
        box-shadow: 0 6px 20px rgba(20, 184, 166, 0.6) !important;
      }
    `;
    document.head.appendChild(styleSheet);
  }
}

export default Markers;
