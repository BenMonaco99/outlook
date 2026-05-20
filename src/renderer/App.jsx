import React, { useState, useEffect } from 'react';
import DragDropZone from './components/DragDropZone';
import EmailDisplay from './components/EmailDisplay';
import ResponseForm from './components/ResponseForm';
import ResponseViewer from './components/ResponseViewer';
import './styles/App.css';

export default function App() {
  const [emailContent, setEmailContent] = useState('');
  const [emailMetadata, setEmailMetadata] = useState({});
  const [tone, setTone] = useState('professional');
  const [style, setStyle] = useState('detailed');
  const [customContext, setCustomContext] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');
  const [responseHistory, setResponseHistory] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (window.emailApp) {
      window.emailApp.onResponseChunk((chunk) => {
        setCurrentResponse((prev) => prev + chunk);
      });

      window.emailApp.onResponseComplete(() => {
        setIsLoading(false);
      });

      window.emailApp.onResponseError((errorMsg) => {
        setError(errorMsg);
        setIsLoading(false);
      });
    }
  }, []);

  const handleEmailDrop = (emailText, metadata) => {
    setEmailContent(emailText);
    setEmailMetadata(metadata);
    setError('');
  };

  const handleDraftResponse = async () => {
    if (!emailContent) {
      setError('Please drop an email first');
      return;
    }

    setIsLoading(true);
    setCurrentResponse('');
    setError('');

    try {
      await window.emailApp.draftResponse(emailContent, tone, style, customContext);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSaveResponse = () => {
    if (currentResponse) {
      setResponseHistory([
        ...responseHistory,
        {
          id: Date.now(),
          response: currentResponse,
          tone,
          style,
          timestamp: new Date().toLocaleString()
        }
      ]);
      setCurrentResponse('');
    }
  };

  const handleClearEmail = () => {
    setEmailContent('');
    setEmailMetadata({});
    setCurrentResponse('');
    setError('');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Email Response Assistant</h1>
        <p className="subtitle">Draft email responses using Claude AI</p>
      </header>

      <div className="app-layout">
        <div className="left-panel">
          <div className="section">
            <h2>Email</h2>
            {emailContent ? (
              <div className="email-loaded">
                <button className="btn btn-secondary" onClick={handleClearEmail}>
                  Clear Email
                </button>
              </div>
            ) : (
              <DragDropZone onEmailDrop={handleEmailDrop} />
            )}
          </div>

          <div className="section">
            <h2>Response Settings</h2>
            <ResponseForm
              tone={tone}
              style={style}
              customContext={customContext}
              onToneChange={setTone}
              onStyleChange={setStyle}
              onContextChange={setCustomContext}
              onSubmit={handleDraftResponse}
              isLoading={isLoading}
              emailLoaded={!!emailContent}
            />
          </div>

          {responseHistory.length > 0 && (
            <div className="section">
              <h2>History ({responseHistory.length})</h2>
              <div className="history-list">
                {responseHistory.map((item) => (
                  <div key={item.id} className="history-item">
                    <div className="history-meta">
                      <span className="history-time">{item.timestamp}</span>
                      <span className="history-settings">{item.tone} • {item.style}</span>
                    </div>
                    <p className="history-preview">{item.response.substring(0, 100)}...</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="right-panel">
          {emailContent && (
            <div className="section">
              <h2>Email Content</h2>
              <EmailDisplay content={emailContent} metadata={emailMetadata} />
            </div>
          )}

          {isLoading || currentResponse && (
            <div className="section">
              <h2>Response</h2>
              <ResponseViewer
                response={currentResponse}
                isLoading={isLoading}
                onCopy={() => {
                  navigator.clipboard.writeText(currentResponse);
                }}
                onRegenerate={handleDraftResponse}
                onSave={handleSaveResponse}
              />
            </div>
          )}

          {error && (
            <div className="error-message">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
