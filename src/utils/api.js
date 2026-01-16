const BASE = "http://localhost:3001";

/**
 * Fetch comments for a document
 * @param {String} docId - Document ID
 * @returns {Promise<Array>} Array of comments
 */
export const getComments = async (docId) => {
  try {
    const response = await fetch(`${BASE}/comments/${docId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch comments: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    // Rethrow so calling code can handle fallback
    throw error;
  }
};

/**
 * Post a new comment
 * @param {Object} payload - Comment data object
 * @returns {Promise<Object>} Created comment
 */
export const postComment = async (payload) => {
  try {
    const response = await fetch(`${BASE}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      throw new Error(`Failed to post comment: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    // Rethrow so calling code can handle fallback
    throw error;
  }
};
