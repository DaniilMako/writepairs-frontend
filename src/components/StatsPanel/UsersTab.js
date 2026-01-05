// frontend/src/components/StatsPanel/UsersTab.js
import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import axios from "axios";

export default function UsersTab() {
  const [users, setUsers] = useState([]);
  const [pairCounts, setPairCounts] = useState({}); // userId → count
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsersAndCounts = async () => {
      try {
        const token = localStorage.getItem("token");

        // 1. Загружаем пользователей
        const usersResponse = await axios.get(`${API_URL}/admin/export-users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const userList = usersResponse.data.users || [];
        setUsers(userList);

        // 2. Загружаем все пары (чтобы посчитать)
        const pairsResponse = await axios.get(`${API_URL}/admin/export-pairs`, {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'text',
        });
        const pairsData = JSON.parse(pairsResponse.data);
        const corpus = Array.isArray(pairsData.corpus) ? pairsData.corpus : [];

        // 3. Считаем пары по user_id
        const counts = {};
        corpus.forEach(pair => {
          const userId = pair.user_id;
          counts[userId] = (counts[userId] || 0) + 1;
        });

        setPairCounts(counts);
      } catch (err) {
        console.error("Failed to load data:", err);
        alert("Ошибка загрузки данных: " + (err.response?.data || err.message));
      } finally {
        setLoading(false);
      }
    };

    loadUsersAndCounts();
  }, []);

  if (loading) return <p>Загрузка пользователей и статистики...</p>;

  return (
    <div>
      <h3>Пользователи: {users.length}</h3>
      {users.length === 0 ? (
        <p>Нет пользователей</p>
      ) : (
        <table className="stats-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Логин</th>
              <th>Роль</th>
              <th>Пар записано</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{pairCounts[user.id] || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
