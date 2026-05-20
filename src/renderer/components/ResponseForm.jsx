import React from 'react';

export default function ResponseForm({
  tone,
  style,
  customContext,
  onToneChange,
  onStyleChange,
  onContextChange,
  onSubmit,
  isLoading,
  emailLoaded
}) {
  return (
    <form className="response-form" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <div className="form-group">
        <label htmlFor="tone">Tone</label>
        <select
          id="tone"
          value={tone}
          onChange={(e) => onToneChange(e.target.value)}
          disabled={isLoading}
        >
          <option value="professional">Professional</option>
          <option value="casual">Casual</option>
          <option value="friendly">Friendly</option>
          <option value="assertive">Assertive</option>
          <option value="diplomatic">Diplomatic</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="style">Style</label>
        <select
          id="style"
          value={style}
          onChange={(e) => onStyleChange(e.target.value)}
          disabled={isLoading}
        >
          <option value="brief">Brief (1-2 sentences)</option>
          <option value="detailed">Detailed (multiple paragraphs)</option>
          <option value="bullet-points">Bullet Points</option>
          <option value="conversational">Conversational</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="context">Additional Context (Optional)</label>
        <textarea
          id="context"
          value={customContext}
          onChange={(e) => onContextChange(e.target.value)}
          placeholder="Add any specific context or instructions for the response..."
          disabled={isLoading}
          rows="4"
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={!emailLoaded || isLoading}
      >
        {isLoading ? 'Generating...' : 'Draft Response'}
      </button>
    </form>
  );
}
