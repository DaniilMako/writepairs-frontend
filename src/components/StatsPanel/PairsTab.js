// frontend/src/components/StatsPanel/PairsTab.js
import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import axios from "axios";

export default function PairsTab() {
  const [pairs, setPairs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPairs = async () => {
      try {
        const token = localStorage.getItem("token");

        // ✅ ВАЖНО: responseType: 'text', потому что сервер отдаёт файл
        const response = await axios.get(`${API_URL}/admin/export-pairs`, {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'text', // ⚠️ Не 'json'!
        });

        // ✅ Распарсить вручную
        const data = JSON.parse(response.data);

        // ✅ Достать corpus
        const corpus = Array.isArray(data.corpus) ? data.corpus : [];

        setPairs(corpus);
      } catch (err) {
        console.error("Failed to load pairs:", err);
        alert("Ошибка загрузки пар: " + (err.response?.data || err.message));
      } finally {
        setLoading(false);
      }
    };

    fetchPairs();
  }, []);

  if (loading) return <p>Загрузка пар...</p>;

  return (
    <div>
      <h3>Пары предложений: {pairs.length}</h3>
      {pairs.length === 0 ? (
        <p>Нет доступных пар</p>
      ) : (
        <table className="stats-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Русский</th>
              <th>Эвенский</th>
              <th>Добавил</th>
              <th>Дата</th>
            </tr>
          </thead>
          <tbody>
            {pairs.slice(0, 100).map((pair) => (
              <tr key={pair.id}>
                <td>{pair.id}</td>
                <td>{pair.russian}</td>
                <td>{pair.even}</td>
                <td>{pair.added_by_email}</td>
                <td>{new Date(pair.created_at).toLocaleString('ru-RU')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
