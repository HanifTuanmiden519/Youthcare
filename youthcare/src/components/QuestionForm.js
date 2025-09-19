import React, { useState } from 'react';
import '../styles/QuestionForm.css';

const QuestionForm = ({ onSubmit }) => {
  const [questionText, setQuestionText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    setIsSubmitting(true);
    
    // จำลองการส่งข้อมูล
    setTimeout(() => {
      onSubmit(questionText.trim());
      setQuestionText('');
      setIsSubmitting(false);
    }, 1000);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuestionText(value);
  };

  return (
    <form className="question-form" onSubmit={handleSubmit}>
      <textarea
        className={`question-input ${questionText.length >= 10000 ? 'limit-reached' : ''}`}
        value={questionText}
        onChange={handleInputChange}
        placeholder="พิมพ์คำถามของคุณที่นี่... (เช่น อกหัก จะเรียนหรือจะทำกิจกรรม จะเรียนต่อคณะอะไรที่ไหน อยากเลิกบุหรี่ พ่อแม่ไม่เข้าใจ คบเพื่อนแบบไหน อยากเปลี่ยนแปลงตนเอง อยากพัฒนาตนเอง อยากแต่งงาน งานดะอฺวะฮฺ ขอกำลังใจ ฯลฯ และอีกสารพันเรื่องคุย ที่อยากคุยกับเรา)"
        required
        maxLength={10000}
        disabled={isSubmitting}
      />
      <div className="character-count">
        {questionText.length}/10000
      </div>
      <button 
        type="submit" 
        className="submit-btn"
        disabled={isSubmitting || !questionText.trim()}
      >
        {isSubmitting ? 'กำลังส่ง...' : 'ส่งคำถาม 📤'}
      </button>
    </form>
  );
};

export default QuestionForm;