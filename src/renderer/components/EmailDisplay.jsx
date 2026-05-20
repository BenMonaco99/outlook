import React from 'react';

export default function EmailDisplay({ content, metadata }) {
  const wordCount = content.split(/\s+/).length;
  const charCount = content.length;

  return (
    <div className="email-display">
      <div className="email-metadata">
        {metadata.from && (
          <div className="metadata-row">
            <span className="label">From:</span>
            <span className="value">{metadata.from}</span>
          </div>
        )}
        {metadata.to && (
          <div className="metadata-row">
            <span className="label">To:</span>
            <span className="value">{metadata.to}</span>
          </div>
        )}
        {metadata.subject && (
          <div className="metadata-row">
            <span className="label">Subject:</span>
            <span className="value">{metadata.subject}</span>
          </div>
        )}
        {metadata.date && (
          <div className="metadata-row">
            <span className="label">Date:</span>
            <span className="value">{metadata.date}</span>
          </div>
        )}
      </div>

      <div className="email-body">
        <p>{content}</p>
      </div>

      <div className="email-stats">
        <span>{wordCount} words</span>
        <span>{charCount} characters</span>
      </div>
    </div>
  );
}
