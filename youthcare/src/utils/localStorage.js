const STORAGE_KEY = 'questions';

export const loadQuestions = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading questions:', error);
    return [];
  }
};

export const saveQuestion = (questionText) => {
  const newQuestion = {
    id: Date.now() + Math.random(), // สร้าง ID ที่ไม่ซ้ำ
    text: questionText,
    timestamp: new Date().toLocaleString('th-TH', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  };

  try {
    const existingQuestions = loadQuestions();
    const updatedQuestions = [newQuestion, ...existingQuestions];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedQuestions));
    return newQuestion;
  } catch (error) {
    console.error('Error saving question:', error);
    return newQuestion;
  }
};

export const clearAllQuestions = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing questions:', error);
  }
};