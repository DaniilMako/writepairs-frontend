// frontend/src/components/StatsPanel/StatsPanel.js
import { useState, useEffect } from "react";
import UsersTab from "./UsersTab";
import PairsTab from "./PairsTab";
import KPITab from "./KPITab";
import "./StatsTabs.css";

export default function StatsPanel() {
  // Восстанавливаем последнюю вкладку
  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem("statsTab");
    return saved && ["users", "pairs", "kpi"].includes(saved) ? saved : "kpi";
  });

  // Сохраняем при смене
  useEffect(() => {
    localStorage.setItem("statsTab", activeTab);
  }, [activeTab]);

  return (
    <div className="stats-panel">
      {/* Вкладки */}
      <div className="api-tabs"> {/* ← используем те же стили */}
        <button
          className={`tab ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
          aria-pressed={activeTab === "users"}
        >
          Пользователи
        </button>
        <button
          className={`tab ${activeTab === "pairs" ? "active" : ""}`}
          onClick={() => setActiveTab("pairs")}
          aria-pressed={activeTab === "pairs"}
        >
          Пары
        </button>
        <button
          className={`tab ${activeTab === "kpi" ? "active" : ""}`}
          onClick={() => setActiveTab("kpi")}
          aria-pressed={activeTab === "kpi"}
        >
          KPI (неактуально)
        </button>
      </div>

      {/* Контент */}
      <div className="api-content">
        {activeTab === "users" && <UsersTab />}
        {activeTab === "pairs" && <PairsTab />}
        {activeTab === "kpi" && <KPITab />}
      </div>
    </div>
  );
}
