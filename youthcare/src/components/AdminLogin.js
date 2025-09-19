import React, { useState } from 'react';
import '../styles/AdminLogin.css';

const AdminLogin = ({ onLogin, onClose }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // ตั้งรหัสผ่านที่นี่ (ในการใช้งานจริงควรเก็บไว้ใน environment variables)
  const ADMIN_PASSWORD = 'Hanif13032549'; // เปลี่ยนรหัสผ่านตามต้องการ

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // จำลองการตรวจสอบรหัสผ่าน
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        onLogin(true);
        setPassword('');
      } else {
        setError('รหัสผ่านไม่ถูกต้อง');
        setPassword('');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="admin-login visible">
      <div className="login-header">
        <h2 className="login-title">เข้าสู่ระบบแอดมิน 🔐</h2>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="login-form">
        <div className="password-field">
          <label htmlFor="password">รหัสผ่าน:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="กรอกรหัสผ่านแอดมิน"
            disabled={isLoading}
            required
            autoFocus
          />
        </div>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <button 
          type="submit" 
          className="login-btn"
          disabled={isLoading || !password.trim()}
        >
          {isLoading ? 'กำลังตรวจสอบ...' : 'เข้าสู่ระบบ'}
        </button>
        
      </form>
    </div>
  );
};

export default AdminLogin;