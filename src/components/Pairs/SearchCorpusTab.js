// frontend/src/components/Pairs/SearchCorpusTab.js
import { useState, useEffect, useCallback, useRef } from 'react';
import { useI18n } from '../../i18n.ts';
import axios from 'axios';
import { API_URL } from '../../config';
import './PairsTabs.css';

export default function SearchCorpusTab() {
  const { t } = useI18n();
  const token = localStorage.getItem('token');
  const [pairs, setPairs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [isInitial, setIsInitial] = useState(true);

  const observer = useRef();
  const lastPairRef = useCallback(
    (node) => {
      if (loadingMore) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      });
      if (node) observer.current.observe(node);
    },
    [loadingMore, hasMore]
  );

  const performSearch = async (reset = false) => {
    const pageToUse = reset ? 1 : page;
    setLoading(reset);
    try {
      const response = await axios.get(`${API_URL}/pairs/search-pairs`, {
        params: { q: searchTerm, page: pageToUse, limit: 20 },
        headers: { Authorization: `Bearer ${token}` },
      });

      const { items, has_more } = response.data;

      setPairs((prev) => (reset ? items : [...prev, ...items]));
      setHasMore(has_more);
      setPage(pageToUse + 1);
      setIsInitial(false);
    } catch (err) {
      setError('Поиск не удался: ' + (err.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadMore = () => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    performSearch(false);
  };

  // Сброс при новом поиске
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (!searchTerm || searchTerm.length < 1) {
        setPairs([]);
        setPage(1);
        setHasMore(false);
        setIsInitial(true);
        setError('');
        return;
      }

      setPairs([]);
      setPage(1);
      setIsInitial(true);
      performSearch(true);
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, []);

  if (error) return <div className="error-box">{error}</div>;

  return (
    <div>
      <h3>Поиск по корпусу</h3>
      <div className="search-box">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Поиск..."
          className="search-input"
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm('')} className="clear-search">
            ✕
          </button>
        )}
      </div>

      {!searchTerm && (
        <p>Введите текст для поиска</p>
      )}

      {loading && isInitial && <p>Идёт поиск...</p>}

      {pairs.length > 0 && (
        <>
          <p>Найдено: {pairs.length} {pairs.length === 1 ? 'результат' : 'результата'}</p>
          <table className="pairs-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Русский</th>
                <th>Эвенский</th>
                {/* <th>Добавил</th> */}
                <th>Дата</th>
              </tr>
            </thead>
            <tbody>
              {pairs.map((pair, index) => (
                <tr
                  key={pair.id}
                  ref={index === pairs.length - 1 ? lastPairRef : null}
                >
                  <td>{pair.id}</td>
                  <td>{pair.russian}</td>
                  <td>{pair.even}</td>
                  {/* <td>{pair.added_by_email}</td> */}
                  <td>{new Date(pair.created_at).toLocaleString('ru-RU')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {loadingMore && <p>Загрузка...</p>}
      {!hasMore && pairs.length > 0 && !loadingMore && (
        <p className="text-muted">Больше нет данных</p>
      )}
    </div>
  );
}
