// frontend/src/components/StatsPanel/KPITab.js
import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import axios from "axios";

export default function KPITab() {
  const [kpi, setKPI] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKPI = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(`${API_URL}/admin/kpis`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setKPI(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Failed to load KPI:", err);
        alert("Ошибка загрузки KPI");
      } finally {
        setLoading(false);
      }
    };

    fetchKPI();
  }, []);

  if (loading) return <p>Загрузка статистики...</p>;

  return (
    <div>
      <h3>KPI — Посещения и время</h3>
      {kpi.length === 0 ? (
        <p>Нет данных</p>
      ) : (
        <table className="stats-table">
          <thead>
            <tr>
              <th>Страница</th>
              <th>Посещений</th>
              <th>Время (сек)</th>
            </tr>
          </thead>
          <tbody>
            {kpi.map((item) => (
              <tr key={item.page_id}>
                <td>{item.title}</td>
                <td>{item.visits}</td>
                <td>{item.time_spent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
