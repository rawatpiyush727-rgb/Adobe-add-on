import React, { useState } from 'react';

/**
 * CommentSidebar - Displays comments for the selected element
 * @param {Array} comments - All comments in the system
 * @param {Object} selectedElement - Currently selected element (or null)
 * @param {Function} onCommentClick - Callback when a comment is clicked
 * @param {Function} onAddComment - Callback to add a new comment
 */
const CommentSidebar = ({ comments, selectedElement, onCommentClick, onAddComment }) => {
  // Form state for adding new comments
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('Anonymous');
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const [selectedCommentId, setSelectedCommentId] = useState(null);

  // Filter comments for the selected element
  const filteredComments = selectedElement
    ? comments.filter(comment => comment.elementId === selectedElement.id)
    : [];

  // Sort comments by newest first (highest timestamp)
  const sortedComments = [...filteredComments].sort((a, b) => b.timestamp - a.timestamp);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!text.trim() || !x || !y || !selectedElement) {
      console.warn("Form validation failed:", { 
        hasText: !!text.trim(), 
        hasX: !!x, 
        hasY: !!y, 
        hasElement: !!selectedElement 
      });
      return;
    }

    // Build comment payload
    const payload = {
      id: Date.now().toString(),
      elementId: selectedElement.id,
      text: text.trim(),
      author: author.trim() || 'Anonymous',
      timestamp: Date.now(),
      x: Number(x),
      y: Number(y)
    };

    console.log("Submitting comment:", payload);
    
    // Call parent callback
    onAddComment(payload);

    // Clear form inputs
    setText('');
    setAuthor('Anonymous');
    setX('');
    setY('');
  };

  // Handle comment click
  const handleCommentClick = (comment) => {
    setSelectedCommentId(comment.id);
    onCommentClick(comment);
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h3 style={styles.title}>
          {selectedElement 
            ? `Comments: ${selectedElement.label || selectedElement.id}`
            : 'Select an element to view comments'
          }
        </h3>
      </div>

      {/* Comment List */}
      <div style={styles.commentList}>
        {sortedComments.length === 0 ? (
          <p style={styles.emptyMessage}>
            {selectedElement ? 'No comments yet' : 'No element selected'}
          </p>
        ) : (
          sortedComments.map(comment => (
            <div
              key={comment.id}
              data-comment-item
              onClick={() => handleCommentClick(comment)}
              style={{
                ...styles.commentItem,
                ...(selectedCommentId === comment.id ? styles.commentItemSelected : {})
              }}
            >
              <div style={styles.commentHeader}>
                <span style={styles.commentAuthor}>{comment.author}</span>
                <span style={styles.commentTime}>
                  {new Date(comment.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p style={styles.commentText}>{comment.text}</p>
              <div style={styles.commentCoords}>
                Position: ({comment.x}, {comment.y})
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Comment Form */}
      {selectedElement && (
        <form onSubmit={handleSubmit} style={styles.form}>
          <h4 style={styles.formTitle}>Add Comment</h4>
          
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter comment text..."
            style={styles.textarea}
            required
          />
          
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Author name"
            style={styles.input}
          />
          
          <div style={styles.coordInputs}>
            <input
              type="number"
              value={x}
              onChange={(e) => setX(e.target.value)}
              placeholder="X coordinate"
              style={styles.coordInput}
              required
            />
            <input
              type="number"
              value={y}
              onChange={(e) => setY(e.target.value)}
              placeholder="Y coordinate"
              style={styles.coordInput}
              required
            />
          </div>
          
          <button type="submit" style={styles.submitButton}>
            Add Comment
          </button>
        </form>
      )}
    </div>
  );
};

// Minimal inline styles
const styles = {
  container: {
    width: '300px',
    height: '100%',
    borderLeft: '2px solid rgba(255, 255, 255, 0.3)',
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)',
    padding: '16px',
    overflowY: 'auto',
    boxSizing: 'border-box',
    boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.1)'
  },
  header: {
    marginBottom: '16px',
    paddingBottom: '12px',
    borderBottom: '2px solid rgba(20, 184, 166, 0.2)'
  },
  title: {
    margin: 0,
    fontSize: '18px',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  commentList: {
    flex: 1,
    marginBottom: '16px',
    overflowY: 'auto'
  },
  emptyMessage: {
    color: '#999',
    fontSize: '14px',
    textAlign: 'center',
    padding: '20px'
  },
  commentItem: {
    padding: '12px',
    marginBottom: '8px',
    backgroundColor: '#fff',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
    animation: 'slideIn 0.4s ease-out',
    transform: 'translateX(0)'
  },
  commentItemSelected: {
    backgroundColor: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
    background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
    borderColor: '#14b8a6',
    boxShadow: '0 4px 12px rgba(20, 184, 166, 0.3)',
    transform: 'translateX(-4px) scale(1.02)'
  },
  commentHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px'
  },
  commentAuthor: {
    fontWeight: '700',
    color: '#0f766e',
    fontSize: '14px'
  },
  commentTime: {
    color: '#999',
    fontSize: '12px',
    fontStyle: 'italic'
  },
  commentText: {
    margin: '8px 0',
    color: '#495057',
    fontSize: '14px',
    lineHeight: '1.5'
  },
  commentCoords: {
    fontSize: '12px',
    color: '#999'
  },
  form: {
    padding: '20px',
    backgroundColor: '#fff',
    border: '2px solid rgba(20, 184, 166, 0.2)',
    borderRadius: '12px',
    boxSizing: 'border-box',
    width: '100%',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    animation: 'fadeInUp 0.5s ease-out'
  },
  formTitle: {
    margin: '0 0 16px 0',
    fontSize: '16px',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  textarea: {
    width: '100%',
    maxWidth: '100%',
    minHeight: '80px',
    padding: '10px',
    marginBottom: '10px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'inherit',
    resize: 'vertical',
    boxSizing: 'border-box',
    transition: 'all 0.3s ease',
    outline: 'none'
  },
  input: {
    width: '100%',
    maxWidth: '100%',
    padding: '10px',
    marginBottom: '10px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    fontSize: '14px',
    boxSizing: 'border-box',
    transition: 'all 0.3s ease',
    outline: 'none'
  },
  coordInputs: {
    display: 'flex',
    gap: '8px',
    marginBottom: '12px',
    width: '100%',
    boxSizing: 'border-box'
  },
  coordInput: {
    flex: 1,
    minWidth: 0,
    maxWidth: '100%',
    padding: '10px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    fontSize: '14px',
    boxSizing: 'border-box',
    transition: 'all 0.3s ease',
    outline: 'none'
  },
  submitButton: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 12px rgba(20, 184, 166, 0.4)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  }
};

// Inject CSS animations and hover effects
if (typeof document !== 'undefined') {
  const styleId = 'comment-sidebar-animations';
  if (!document.getElementById(styleId)) {
    const styleSheet = document.createElement('style');
    styleSheet.id = styleId;
    styleSheet.textContent = `
      @keyframes slideIn {
        from {
          opacity: 0;
          transform: translateX(20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      /* Hover effects for comment items */
      [data-comment-item]:hover {
        transform: translateX(-4px) !important;
        box-shadow: 0 4px 12px rgba(20, 184, 166, 0.2) !important;
        border-color: #14b8a6 !important;
      }
      /* Focus effects for inputs */
      textarea:focus, input:focus {
        border-color: #14b8a6 !important;
        box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1) !important;
      }
      /* Button hover effect */
      button[type="submit"]:hover {
        transform: translateY(-2px) !important;
        box-shadow: 0 6px 20px rgba(20, 184, 166, 0.5) !important;
      }
      button[type="submit"]:active {
        transform: translateY(0) !important;
      }
    `;
    document.head.appendChild(styleSheet);
  }
}

export default CommentSidebar;
