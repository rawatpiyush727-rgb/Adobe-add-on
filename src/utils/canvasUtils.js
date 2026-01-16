/**
 * Get canvas element's bounding rectangle
 * Tries multiple common selectors to find the canvas container
 * @returns {DOMRect|null} Bounding rectangle or null if not found
 */
export const getCanvasRect = () => {
  const selectors = [
    ".canvas-root",
    ".editor-canvas",
    ".express-canvas",
    "main",
    "#root"
  ];

  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element) {
      return element.getBoundingClientRect();
    }
  }

  console.warn("Canvas element not found. Tried selectors:", selectors);
  return null;
};

/**
 * Convert client coordinates to canvas coordinates
 * @param {Number} clientX - X coordinate relative to viewport
 * @param {Number} clientY - Y coordinate relative to viewport
 * @param {DOMRect} canvasRect - Canvas bounding rectangle
 * @returns {Object} Canvas coordinates { x, y }
 */
export const clientToCanvasCoords = (clientX, clientY, canvasRect) => {
  return {
    x: Math.round(clientX - canvasRect.left),
    y: Math.round(clientY - canvasRect.top)
  };
};
