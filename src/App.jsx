// import React, { useState } from 'react';
// import CommentSidebar from './components/CommentSidebar';
// import Markers from './components/Markers';
// import './styles/simple.css';

// /**
//  * Main App component
//  * Manages comments state and coordinates between sidebar and markers
//  */
// const App = () => {
//   // State for comments and selected elements
//   const [comments, setComments] = useState([]);
//   const [selectedElement, setSelectedElement] = useState({ 
//     id: 'el-1', 
//     label: 'Sample Element' 
//   });
//   const [selectedCommentId, setSelectedCommentId] = useState(null);

//   // Handle adding a new comment
//   const handleAddComment = (payload) => {
//     setComments(prev => [payload, ...prev]);
//   };

//   // Handle clicking on a comment
//   const handleCommentClick = (comment) => {
//     console.log(comment);
//     setSelectedCommentId(comment.id);
//   };

//   return (
//     <div style={styles.app}>
//       {/* Canvas area (left side) */}
//       <div className="canvas-root" style={styles.canvasArea}>
//         {/* Animated background grid */}
//         <div style={styles.gridPattern}></div>
        
//         {/* Floating decorative elements */}
//         <div style={styles.floatingCircle1}></div>
//         <div style={styles.floatingCircle2}></div>
//         <div style={styles.floatingCircle3}></div>
        
//         {/* Welcome message when no comments */}
//         {comments.length === 0 && (
//           <div style={styles.welcomeMessage}>
//             <h2 style={styles.welcomeTitle}>Canvas Area</h2>
//             <p style={styles.welcomeText}>Add comments to see markers appear here</p>
//           </div>
//         )}
        
//         <Markers comments={comments} selectedId={selectedCommentId} />
//       </div>

//       {/* Sidebar (right side) */}
//       <CommentSidebar
//         comments={comments}
//         selectedElement={selectedElement}
//         onCommentClick={handleCommentClick}
//         onAddComment={handleAddComment}
//       />
//     </div>
//   );
// };

// // Enhanced layout styles with animations
// const styles = {
//   app: {
//     display: 'flex',
//     width: '100%',
//     height: '100vh',
//     overflow: 'hidden',
//     background: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)'
//   },
//   canvasArea: {
//     flex: 1,
//     position: 'relative',
//     background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #a7f3d0 100%)',
//     borderRight: '2px solid rgba(20, 184, 166, 0.3)',
//     overflow: 'hidden'
//   },
//   gridPattern: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     width: '100%',
//     height: '100%',
//     backgroundImage: `
//       linear-gradient(rgba(20, 184, 166, 0.15) 1px, transparent 1px),
//       linear-gradient(90deg, rgba(20, 184, 166, 0.15) 1px, transparent 1px)
//     `,
//     backgroundSize: '50px 50px',
//     animation: 'gridMove 20s linear infinite',
//     pointerEvents: 'none',
//     zIndex: 0
//   },
//   floatingCircle1: {
//     position: 'absolute',
//     width: '250px',
//     height: '250px',
//     borderRadius: '50%',
//     background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.25), rgba(5, 150, 105, 0.25))',
//     top: '10%',
//     left: '10%',
//     animation: 'float 6s ease-in-out infinite',
//     pointerEvents: 'none',
//     filter: 'blur(50px)',
//     zIndex: 0
//   },
//   floatingCircle2: {
//     position: 'absolute',
//     width: '200px',
//     height: '200px',
//     borderRadius: '50%',
//     background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(6, 182, 212, 0.2))',
//     top: '60%',
//     right: '15%',
//     animation: 'float 8s ease-in-out infinite reverse',
//     pointerEvents: 'none',
//     filter: 'blur(40px)',
//     zIndex: 0
//   },
//   floatingCircle3: {
//     position: 'absolute',
//     width: '220px',
//     height: '220px',
//     borderRadius: '50%',
//     background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.25), rgba(20, 184, 166, 0.25))',
//     bottom: '15%',
//     left: '20%',
//     animation: 'float 7s ease-in-out infinite',
//     pointerEvents: 'none',
//     filter: 'blur(45px)',
//     zIndex: 0
//   },
//   welcomeMessage: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     textAlign: 'center',
//     zIndex: 10,
//     animation: 'fadeIn 1s ease-in',
//     pointerEvents: 'none'
//   },
//   welcomeTitle: {
//     fontSize: '36px',
//     fontWeight: '700',
//     background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     margin: '0 0 16px 0',
//     textShadow: '0 2px 10px rgba(0,0,0,0.1)'
//   },
//   welcomeText: {
//     fontSize: '18px',
//     color: '#047857',
//     margin: 0,
//     opacity: 0.9,
//     fontWeight: '500'
//   }
// };

// // CSS animations (injected via style tag)
// if (typeof document !== 'undefined') {
//   const styleId = 'app-animations';
//   if (!document.getElementById(styleId)) {
//     const styleSheet = document.createElement('style');
//     styleSheet.id = styleId;
//     styleSheet.textContent = `
//       @keyframes gridMove {
//         0% { transform: translate(0, 0); }
//         100% { transform: translate(50px, 50px); }
//       }
//       @keyframes float {
//         0%, 100% { transform: translate(0, 0) scale(1); }
//         50% { transform: translate(20px, -30px) scale(1.1); }
//       }
//       @keyframes fadeIn {
//         from { opacity: 0; transform: translate(-50%, -60%); }
//         to { opacity: 1; transform: translate(-50%, -50%); }
//       }
//     `;
//     document.head.appendChild(styleSheet);
//   }
// }

// export default App;
import React, { useEffect, useState } from "react";
import CommentSidebar from "./components/CommentSidebar";
import Markers from "./components/Markers";
import "./styles/simple.css";

// 🔹 BACKEND URL (Person 3 will give this)
const API_BASE = "https://supercritical-persistently-aria.ngrok-free.dev  "; // e.g. https://abc123.ngrok.app

/**
 * Main App component
 * Integrates:
 * - Sandbox (element selection + highlight)
 * - Backend (comments storage)
 */
const App = ({ sandboxProxy }) => {
  const [comments, setComments] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedCommentId, setSelectedCommentId] = useState(null);

  // 🔹 Ask sandbox for currently selected element
  const pollSelectedElement = async () => {
    if (!sandboxProxy) {
      // Fallback: set a default element for testing
      setSelectedElement({
        id: 'test-element-1',
        label: 'Sample Element',
        rect: null
      });
      fetchComments('test-element-1');
      return;
    }

    const result = await sandboxProxy.triggerSelectionPoll();
    if (result?.elementId) {
      setSelectedElement({
        id: result.elementId,
        label: result.label || result.elementId,
        rect: result.rect || null
      });

      // Load comments for this element
      fetchComments(result.elementId);
    }
  };

  // 🔹 Fetch comments from backend
  const fetchComments = async (elementId) => {
    try {
      const res = await fetch(`${API_BASE}/comments?elementId=${elementId}`);
      const data = await res.json();
      setComments(data || []);
    } catch (err) {
      console.error("Failed to fetch comments", err);
    }
  };

  // 🔹 Add new comment (called by CommentSidebar)
  const handleAddComment = async (payload) => {
    if (!selectedElement) {
      console.warn("Cannot add comment: no element selected");
      return;
    }

    const newComment = {
      ...payload,
      elementId: selectedElement.id
    };

    // Update local state immediately (optimistic update)
    setComments((prev) => [newComment, ...prev]);

    // Try to save to backend (non-blocking)
    try {
      const response = await fetch(`${API_BASE}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newComment)
      });
      
      if (!response.ok) {
        console.warn("Backend save failed, but comment added locally");
      }
    } catch (err) {
      console.warn("Backend unavailable, comment saved locally only:", err.message);
    }
  };

  // 🔹 Click comment → highlight element
  const handleCommentClick = async (comment) => {
    setSelectedCommentId(comment.id);

    if (sandboxProxy) {
      await sandboxProxy.highlightElement(comment.elementId);
    }
  };

  // 🔹 Initial poll (manual but reliable)
  useEffect(() => {
    pollSelectedElement();
  }, []);

  return (
    <div style={styles.app}>
      {/* Canvas area */}
      <div className="canvas-root" style={styles.canvasArea}>
        {comments.length === 0 && (
          <div style={styles.welcomeMessage}>
            <h2 style={styles.welcomeTitle}>Canvas Area</h2>
            <p style={styles.welcomeText}>
              Select an element and add comments
            </p>
          </div>
        )}

        <Markers comments={comments} selectedId={selectedCommentId} />
      </div>

      {/* Sidebar */}
      <CommentSidebar
        comments={comments}
        selectedElement={selectedElement}
        onAddComment={handleAddComment}
        onCommentClick={handleCommentClick}
        onRefreshSelection={pollSelectedElement} // optional button
      />
    </div>
  );
};

// Enhanced styles with teal theme
const styles = {
  app: {
    display: "flex",
    width: "100%",
    height: "100vh",
    overflow: "hidden",
    background: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)"
  },
  canvasArea: {
    flex: 1,
    position: "relative",
    background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #a7f3d0 100%)",
    borderRight: "2px solid rgba(20, 184, 166, 0.3)",
    overflow: "hidden"
  },
  welcomeMessage: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    textAlign: "center",
    zIndex: 10,
    pointerEvents: "none"
  },
  welcomeTitle: {
    fontSize: "36px",
    fontWeight: "700",
    background: "linear-gradient(135deg, #0f766e, #14b8a6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    margin: "0 0 16px 0"
  },
  welcomeText: {
    fontSize: "18px",
    color: "#047857",
    margin: 0,
    opacity: 0.9,
    fontWeight: "500"
  }
};

export default App;