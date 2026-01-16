import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Mock sandboxProxy for testing (remove when integrating with Adobe Express)
const mockSandboxProxy = {
  triggerSelectionPoll: async () => {
    // Simulate a selected element for testing
    return {
      elementId: 'test-element-1',
      label: 'Sample Element',
      rect: { x: 100, y: 100, width: 200, height: 50 }
    };
  },
  highlightElement: async (elementId) => {
    console.log('Highlighting element:', elementId);
  }
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App sandboxProxy={mockSandboxProxy} />
  </StrictMode>,
)
