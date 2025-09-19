import React, { useState } from 'react';
import '../styles/QuestionItem.css';

const QuestionItem = ({ question }) => {
  const [isCopied, setIsCopied] = useState(false);

  const copyQuestion = async () => {
    try {
      await navigator.clipboard.writeText(question.text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = question.text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="question-item">
      <div className="question-text">{question.text}</div>
      <div className="question-meta">
        <span className="question-time">
          ส่งเมื่อ: {question.timestamp}
        </span>
        <button 
          className={`copy-btn ${isCopied ? 'copied' : ''}`}
          onClick={copyQuestion}
        >
          {isCopied ? 'คัดลอกแล้ว!' : 'คัดลอก'}
        </button>
      </div>
    </div>
  );
};

export default QuestionItem;