// frontend/src/components/Pairs/MyPairsTab.js
import { useState, useEffect, useCallback } from 'react';
import { useI18n } from '../../i18n.ts';
import axios from 'axios';
import { API_URL } from '../../config';
import './PairsTabs.css'; // Стили вкладок

export default function MyPairsTab({ onPairAdded }) {
  const { t } = useI18n();
  const token = localStorage.getItem('token');
  const [pairs, setPairs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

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
        headers: { Authorization: `Bearer ${token}` },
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
  }, [token, t]);
  
  useEffect(() => {
    loadPairs();
  }, [loadPairs]);

  const handleDelete = async (id) => {
    if (!window.confirm(t.confirmDelete)) return;
    setDeleting(id);
    try {
      await axios.delete(`${API_URL}/pairs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadPairs();
    } catch (err) {
      alert(err.response?.data?.detail || t.deleteError || 'Ошибка удаления');
    } finally {
      setDeleting(null);
    }
  };

  const handleEdit = async (e, pair) => {
    e.preventDefault();
    try {
      await axios.put(
        `${API_URL}/pairs/${pair.id}`,
        { russian: editing.russian.trim(), even: editing.even.trim() },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setEditing(null);
      loadPairs();
    } catch (err) {
      alert(err.response?.data?.detail || t.saveError || 'Ошибка сохранения');
    }
  };

  if (loading) return <p>{t.loading}...</p>;
  if (error) return <div className="error-box">{error}</div>;
  if (!pairs.length) return <p>{t.noPairs}</p>;

  return (
    <div>
      <h3>Мои пары: {pairs.length}</h3>
      <table className="pairs-table">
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
              <td>{pair.id}</td>
              <td>{editing?.id === pair.id ? (
                <textarea value={editing.russian} onChange={(e) => setEditing({ ...editing, russian: e.target.value })} rows={2} />
              ) : pair.russian}</td>
              <td>{editing?.id === pair.id ? (
                <textarea value={editing.even} onChange={(e) => setEditing({ ...editing, even: e.target.value })} rows={2} />
              ) : pair.even}</td>
              <td>{new Date(pair.created_at).toLocaleString('ru-RU')}</td>
              <td>
                {editing?.id === pair.id ? (
                  <div className="edit-actions">
                    <button onClick={(e) => handleEdit(e, editing)} className="save-btn">{t.save}</button>
                    <button onClick={() => setEditing(null)} className="cancel-btn">{t.cancel}</button>
                  </div>
                ) : (
                  <div className="edit-actions">
                    <button onClick={() => setEditing(pair)} className="edit-btn" disabled={!!editing}>{t.edit}</button>
                    <button onClick={() => handleDelete(pair.id)} className="delete-btn" disabled={!!editing || deleting === pair.id}>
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
  );
}
