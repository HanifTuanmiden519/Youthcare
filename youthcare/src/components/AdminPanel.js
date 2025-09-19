import React, { useState } from 'react';
import QuestionItem from './QuestionItem';
import '../styles/AdminPanel.css';

const AdminPanel = ({ questions, isVisible, onClose, onLogout }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!isVisible) return null;

  const handleLogout = () => {
    if (window.confirm('ต้องการออกจากระบบแอดมินหรือไม่?')) {
      onLogout();
    }
  };

  const exportQuestions = () => {
    const dataStr = JSON.stringify(questions, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `questions_${new Date().toLocaleDateString('th-TH')}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="admin-panel visible">
      <div className="admin-header">
        <h2 className="admin-title">คำถามที่ได้รับ 📝 ({questions.length})</h2>
        <div className="admin-controls">
          {questions.length > 0 && (
            <button className="export-btn" onClick={exportQuestions}>
              📤 Export
            </button>
          )}
          <button className="logout-btn" onClick={handleLogout}>
            🚪 ออกจากระบบ
          </button>
          <button className="toggle-btn" onClick={onClose}>
            ปิด
          </button>
        </div>
      </div>
      
      <div className="questions-list">
        {questions.length === 0 ? (
          <div className="empty-state">
            ยังไม่มีคำถามใดๆ
          </div>
        ) : (
          questions.map(question => (
            <QuestionItem 
              key={question.id} 
              question={question} 
            />
          ))
        )}
      </div>
    </div>
  );
};

export default AdminPanel;