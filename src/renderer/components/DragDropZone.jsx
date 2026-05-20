import React, { useRef } from 'react';

export default function DragDropZone({ onEmailDrop }) {
  const dragRef = useRef(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const parseEmail = (text) => {
    const lines = text.split('\n');
    const metadata = {
      from: '',
      to: '',
      subject: '',
      date: ''
    };

    let bodyStartIndex = 0;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.toLowerCase().startsWith('from:')) {
        metadata.from = line.substring(5).trim();
      } else if (line.toLowerCase().startsWith('to:')) {
        metadata.to = line.substring(3).trim();
      } else if (line.toLowerCase().startsWith('subject:')) {
        metadata.subject = line.substring(8).trim();
      } else if (line.toLowerCase().startsWith('date:')) {
        metadata.date = line.substring(5).trim();
      } else if (line.trim() === '' && i > 4) {
        bodyStartIndex = i + 1;
        break;
      }
    }

    const body = lines.slice(bodyStartIndex).join('\n').trim();
    return { body, metadata };
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    const text = e.dataTransfer.getData('text');

    if (files.length > 0) {
      const file = files[0];
      const content = await file.text();
      const { body, metadata } = parseEmail(content);
      onEmailDrop(body, metadata);
    } else if (text) {
      const { body, metadata } = parseEmail(text);
      onEmailDrop(body, metadata);
    }
  };

  return (
    <div
      ref={dragRef}
      className={`drag-drop-zone ${isDragging ? 'dragging' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <svg className="drop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="17 8 12 3 7 8"></polyline>
        <line x1="12" y1="3" x2="12" y2="15"></line>
      </svg>
      <h3>Drag and drop an email</h3>
      <p>Or paste email text here</p>
      <p className="hint">Supports .eml files or plain text emails</p>
    </div>
  );
}
