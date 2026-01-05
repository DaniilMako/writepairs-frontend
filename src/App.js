// src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

import APIDocumentation from "./components/APIDocumentation/APIDocumentation";
import IntroPanel from "./components/IntroPanel/IntroPanel";
import Sidebar from "./components/Sidebar/Sidebar";
import StatsPanel from "./components/StatsPanel/StatsPanel";
import LoginPage from "./components/Auth/LoginPage";
import RegisterPage from "./components/Auth/RegisterPage";
import ProfilePage from "./components/ProfilePage/ProfilePage";
import SentenceForm from "./components/Pairs/SentenceForm";
import SentenceList from "./components/Pairs/SentenceList";
import TranslatorPage from "./components/TranslatorPage/TranslatorPage";
import PairsPage from "./components/Pairs/PairsPage";

import "./App.css";
import { useEffect, useState } from "react";
import { API_URL } from "./config";
import axios from "axios";

// 🔧 Настройка axios (можно вынести в отдельный файл позже)
axios.defaults.baseURL = API_URL;

// Добавим интерцептор для логирования ошибок (опционально)
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Axios error:", error);
    return Promise.reject(error);
  }
);

function AppContent() {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState(null);

  // ✅ Получаем токен из localStorage
  const token = localStorage.getItem("token");

  // ✅ Зависимость от `token` — будет перезапускаться при входе/выходе
  useEffect(() => {
    // Если токена нет — сбрасываем состояние
    if (!token) {
      setIsAuthenticated(false);
      setRole(null);
      return;
    }

    // Если токен есть — проверяем его
    axios
      .get("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setIsAuthenticated(true);
        setRole(response.data.role);
      })
      .catch((error) => {
        console.error("Auth error:", error);
        // Если 401 — токен невалиден
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
        }
        setIsAuthenticated(false);
        setRole(null);
      });
  }, [token]); // ✅ Запускаем при изменении токена

  const handleLogout = () => {
    localStorage.removeItem("token");
    // При следующем рендере token изменится → useEffect сработает
  };

  // Публичные пути
  const publicPaths = ["/description", "/main", "/conclusion", "/translator", ];

  if (!isAuthenticated && !["/login", "/register", ...publicPaths].includes(location.pathname)) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      {/* Теперь Sidebar будет обновляться автоматически */}
      <Sidebar isAuthenticated={isAuthenticated} role={role} onLogout={handleLogout} />

      <main className="content">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<Navigate to="/description" replace />} />
          <Route path="/description" element={<IntroPanel />} />
          <Route path="/translator" element={<TranslatorPage />} />
          <Route path="/sentenceform" element={<SentenceForm />} />
          <Route path="/sentencelist" element={<SentenceList />} />
          <Route path="/pairs" element={<PairsPage />} />
          
          <Route path="/profile" element={isAuthenticated ? <ProfilePage role={role} /> : <Navigate to="/login" />} />
            {role === "admin" ? (
              <>
                <Route path="/api" element={<APIDocumentation />} />
                <Route path="/stats" element={<StatsPanel />} />
              </>
            ) : null}
        </Routes>
      </main>
    </div>
  );
}


function App() {
  return (
    <Router>
      <div className="body">
        <AppContent />
      </div>
    </Router>
  );
}

export default App;
