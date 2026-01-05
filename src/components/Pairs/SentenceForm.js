// frontend/src/components/Pairs/SentenceForm.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../../i18n.ts';
import './SentenceForm.css';
import axios from 'axios';
import { API_URL } from '../../config';

export default function SentenceForm({ onPairAdded }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [russian, setRussian] = useState('');
  const [even, setEven] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Проверка авторизации
  const token = localStorage.getItem('token');
  const isAuthenticated = !!token;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      setError(t.sessionExpired);
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    if (!russian.trim() || !even.trim()) {
      setError(t.fillAll);
      return;
    }

    setLoading(true);
    setError('');

    try {
      await axios.post(
        `${API_URL}/pairs`,
        { russian, even },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Успешно добавлено
      setRussian('');
      setEven('');
      if (onPairAdded) onPairAdded(); // Обновить список
    } catch (err) {
      const message = err.response?.data?.detail || err.message;

      if (err.response?.status === 401) {
        setError(t.sessionExpired);
        localStorage.removeItem('token');
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Специальные буквы эвенского алфавита
  const specialChars = ['Ӈ', 'ӈ', 'Ө', 'ө', 'Ӫ', 'ӫ'];

  const insertChar = (char) => {
    setEven((prev) => prev + char);
  };

  return (
    <div className="sentence-form-container">
      <p>На этой странице вы можете записать и сохранить пары предложений «русский ↔ эвенский».</p>
      {/* <h2 className="form-title">{t.add}</h2> */}

      {!isAuthenticated && (
        <div className="auth-warning">
          <p>{t.loginToAdd}</p>
          <button onClick={() => navigate('/login')} className="login-link">
            {t.login}
          </button>
        </div>
      )}

      {error && <div className="error-box">{error}</div>}

      <form onSubmit={handleSubmit} className="sentence-form" noValidate>
        <div className="form-group">
          <label>{t.russian}</label>
          <textarea
            value={russian}
            onChange={(e) => setRussian(e.target.value)}
            placeholder={t.russianPlaceholder}
            disabled={!isAuthenticated || loading}
            rows="3"
          />
        </div>

        <div className="form-group">
          <label>{t.even}</label>
          <textarea
            value={even}
            onChange={(e) => setEven(e.target.value)}
            placeholder={t.evenPlaceholder}
            disabled={!isAuthenticated || loading}
            rows="3"
          />

          <div className="char-buttons">
            {specialChars.map((char) => (
              <button
                key={char}
                type="button"
                onClick={() => insertChar(char)}
                className="char-btn"
                disabled={!isAuthenticated || loading}
                aria-label={`Вставить ${char}`}
              >
                {char}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" disabled={!isAuthenticated || loading} className="submit-btn">
          {loading ? (
            <>
              <span className="spinner"></span>
              {t.saving}
            </>
          ) : (
            t.add
          )}
        </button>
      </form>
    </div>
  );
}
