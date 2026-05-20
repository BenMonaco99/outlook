import React, { useState } from 'react';

export default function ResponseViewer({ response, isLoading, onCopy, onRegenerate, onSave }) {
  const [showCopyFeedback, setShowCopyFeedback] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(response);

  React.useEffect(() => {
    setEditedText(response);
  }, [response]);

  const handleCopy = () => {
    navigator.clipboard.writeText(editedText || response);
    setShowCopyFeedback(true);
    setTimeout(() => setShowCopyFeedback(false), 2000);
    onCopy();
  };

  return (
    <div className="response-viewer">
      {isLoading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Generating response...</p>
        </div>
      )}

      {response && (
        <>
          <div className="response-actions">
            <button className="btn btn-small" onClick={handleCopy} title="Copy to clipboard">
              {showCopyFeedback ? '✓ Copied' : '📋 Copy'}
            </button>
            <button className="btn btn-small" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? '✓ Done' : '✏️ Edit'}
            </button>
            <button className="btn btn-small" onClick={onRegenerate}>
              🔄 Regenerate
            </button>
            <button className="btn btn-small btn-primary" onClick={onSave}>
              💾 Save
            </button>
          </div>

          <div className="response-content">
            {isEditing ? (
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                className="response-textarea"
              />
            ) : (
              <div className="response-text">
                {response.split('\n').map((line, idx) => (
                  <p key={idx}>{line || <br />}</p>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
