import React, { useState, useEffect } from 'react';
import QuestionForm from './components/QuestionForm';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/AdminLogin';
import { loadQuestions, saveQuestion } from './utils/localStorage';
import './styles/App.css';

function App() {
  const [questions, setQuestions] = useState([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const savedQuestions = loadQuestions();
    setQuestions(savedQuestions);
    
    // ตรวจสอบว่าแอดมินเข้าสู่ระบบไว้แล้วหรือไม่
    const adminSession = sessionStorage.getItem('adminAuthenticated');
    if (adminSession === 'true') {
      setIsAdminAuthenticated(true);
    }
  }, []);

  const handleQuestionSubmit = (questionText) => {
    const newQuestion = saveQuestion(questionText);
    setQuestions(prev => [newQuestion, ...prev]);
    
    setSuccessMessage('ส่งคำถามเรียบร้อยแล้ว! ขอบคุณที่ฝากคำถามไว้ 😊');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleAdminLogin = (success) => {
    if (success) {
      setIsAdminAuthenticated(true);
      setShowAdmin(true);
      sessionStorage.setItem('adminAuthenticated', 'true');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setShowAdmin(false);
    sessionStorage.removeItem('adminAuthenticated');
  };

  const handleToggleAdmin = () => {
    if (isAdminAuthenticated) {
      setShowAdmin(!showAdmin);
    } else {
      setShowAdmin(true);
    }
  };

  return (
    <div className="App">
      <div className="floating-elements">
        <div className="floating-circle"></div>
        <div className="floating-circle"></div>
        <div className="floating-circle"></div>
      </div>

      <div className="container">
        <div className="main-card">
          <h1 className="title">ฝากคำถามได้เลย <br></br>YOUTH CARE มีคำตอบ</h1>
          <p className="subtitle">
            มีคำถามอะไรอยากถาม? ฝากไว้ที่นี่ได้เลย<br />
            อกหัก จะเรียนหรือจะทำกิจกรรม จะเรียนต่อคณะอะไรที่ไหน อยากเลิกบุหรี่ พ่อแม่ไม่เข้าใจ คบเพื่อนแบบไหน อยากเปลี่ยนแปลงตนเอง อยากพัฒนาตนเอง อยากแต่งงาน งานดะอฺวะฮฺ ขอกำลังใจ ฯลฯ และอีกสารพันเรื่องคุย ที่อยากคุยกับเรา
            <br />
            เราจะเอาไปตอบในเฟสบุคให้นะครับ
          </p>

          {successMessage && (
            <div className="success-message show">
              {successMessage}
            </div>
          )}

          <QuestionForm onSubmit={handleQuestionSubmit} />

          <button 
            className="toggle-btn" 
            onClick={handleToggleAdmin}
          >
            {showAdmin && isAdminAuthenticated ? 'ปิดแผงแอดมิน' : 'ดูคำถามที่ส่งมา (สำหรับแอดมิน)'}
          </button>
        </div>

        {showAdmin && !isAdminAuthenticated && (
          <AdminLogin 
            onLogin={handleAdminLogin}
            onClose={() => setShowAdmin(false)}
          />
        )}

        {showAdmin && isAdminAuthenticated && (
          <AdminPanel 
            questions={questions} 
            isVisible={showAdmin}
            onClose={() => setShowAdmin(false)}
            onLogout={handleAdminLogout}
          />
        )}
      </div>
    </div>
  );
}

export default App;