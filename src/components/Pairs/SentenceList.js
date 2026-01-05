// frontend/src/components/Pairs/SentenceList.js
import { useState, useEffect, useCallback } from 'react';
import { useI18n } from '../../i18n.ts';
import './SentenceList.css';
import axios from 'axios';
import { API_URL } from '../../config';

export default function SentenceList() {
  const { t } = useI18n();
  const token = localStorage.getItem('token');
  const [pairs, setPairs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  // === Загрузка пар при монтировании ===
  const loadPairs = useCallback(async () => {
    setLoading(true);
    setError('');

    if (!token) {
      setError(t.loginToAdd);
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`${API_URL}/pairs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPairs(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      if (err.response?.status === 401) {
        setError(t.sessionExpired);
        localStorage.removeItem('token');
      } else {
        setError(err.response?.data?.detail || t.loadError || 'Ошибка загрузки');
      }
      setPairs([]);
    } finally {
      setLoading(false);
    }
  }, [token, t.sessionExpired, t.loadError, t.loginToAdd]);

  useEffect(() => {
    loadPairs();
  }, [loadPairs]);

  // === Удаление пары ===
  const handleDelete = async (id) => {
    if (!window.confirm(t.confirmDelete)) return;

    setDeleting(id);
    try {
      await axios.delete(`${API_URL}/pairs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Успешно удалено → обновляем список
      loadPairs();
    } catch (err) {
      const message = err.response?.data?.detail || t.deleteError || 'Ошибка удаления';
      alert(message);
    } finally {
      setDeleting(null);
    }
  };

  // === Редактирование пары ===
  const handleEdit = async (e, pair) => {
    e.preventDefault();

    try {
      await axios.put(
        `${API_URL}/pairs/${pair.id}`,
        {
          russian: editing.russian.trim(),
          even: editing.even.trim(),
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setEditing(null);
      loadPairs(); // Обновляем список
    } catch (err) {
      const message = err.response?.data?.detail || t.saveError || 'Ошибка сохранения';
      alert(message);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <p>{t.loading}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-box">
        {error}
        {!token && (
          <button
            onClick={() => (window.location.href = '/login')}
            className="login-link"
          >
            {t.login}
          </button>
        )}
      </div>
    );
  }

  if (!pairs.length) {
    return (
      <div className="no-pairs">
        <p>{t.noPairs}</p>
        <p className="text-sm text-gray-500 mt-1">{t.saveToSee}</p>
      </div>
    );
  }

  return (
    <div className="sentence-list">
      <p>На этой странице вы видите все свои пары «русский ↔ эвенский», которые вы сохранили. Их можно редактировать или удалять.</p>
      <div className="sentence-list-header">
        <h1 className="sentence-list-title">
          {t.myPairs}: <span className="pair-count-badge">{pairs.length}</span>
        </h1>
      </div>

      {/* Только таблица — в скролл-обёртке */}
      <div className="table-container">
        <table className="sentence-table">
          <thead>
            <tr>
              <th>#</th>
              <th>{t.russian}</th>
              <th>{t.even}</th>
              <th>{t.date}</th>
              <th>{t.actions}</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((pair) => (
              <tr key={pair.id}>
                <td className="col-id">{pair.id}</td>
                <td className="col-text text-russian">
                  {editing?.id === pair.id ? (
                    <textarea
                      value={editing.russian}
                      onChange={(e) =>
                        setEditing({ ...editing, russian: e.target.value })
                      }
                      className="edit-textarea"
                      rows={2}
                    />
                  ) : (
                    pair.russian
                  )}
                </td>
                <td className="col-text text-even">
                  {editing?.id === pair.id ? (
                    <textarea
                      value={editing.even}
                      onChange={(e) =>
                        setEditing({ ...editing, even: e.target.value })
                      }
                      className="edit-textarea"
                      rows={2}
                    />
                  ) : (
                    pair.even
                  )}
                </td>
                <td className="col-date">
                  {new Date(pair.created_at).toLocaleDateString('ru-RU')}
                  <br />
                  {new Date(pair.created_at).toLocaleTimeString('ru-RU', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
                <td className="actions-cell">
                  {editing?.id === pair.id ? (
                    <div className="edit-actions">
                      <button
                        onClick={(e) => handleEdit(e, editing)}
                        className="save-btn"
                      >
                        {t.save}
                      </button>
                      <button
                        onClick={() => setEditing(null)}
                        className="cancel-btn"
                      >
                        {t.cancel}
                      </button>
                    </div>
                  ) : (
                    <div className="row-actions">
                      <button
                        onClick={() => setEditing(pair)}
                        className="edit-btn"
                        disabled={!!editing}
                      >
                        {t.edit}
                      </button>
                      <button
                        onClick={() => handleDelete(pair.id)}
                        className="delete-btn"
                        disabled={!!editing || deleting === pair.id}
                      >
                        {deleting === pair.id ? t.deleting : t.delete}
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

}
