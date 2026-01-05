// src/components/ProfilePage/ProfilePage.js
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./ProfilePage.css";
import axios from "axios";
import { APP_VERSION, BUILD_DATE } from '../../version';

// Конфиг API
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

// Настроим axios (можно вынести в отдельный файл позже)
axios.defaults.baseURL = API_URL;

export default function ProfilePage({ role }) {
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedUserEmail, setSelectedUserEmail] = useState("");
  const [loadingUsers, setLoadingUsers] = useState(false);
  const navigate = useNavigate();

  // === Получение email из токена ===
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const userEmail = payload.sub || "Неизвестный пользователь";
      setEmail(userEmail);
      setSelectedUserEmail(userEmail); // По умолчанию — сам админ
    } catch (e) {
      console.error("Invalid token", e);
      localStorage.removeItem("token");
      navigate("/login");
    }
  }, [navigate]);

  // === Скачать: KPI и Pages ===
  const handleDownloadKPI = async () => {
    try {
      const response = await axios.get("/admin/export-db", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        responseType: "blob", // ⚠️ Обязательно!
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "db_ru_even_backup_kpi_pages.json";
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      const message = error.response?.data
        ? await error.response.data.text()
        : "Не удалось скачать базу (KPI и Pages)";
      alert("Ошибка: " + message);
    }
  };

  // === Скачать: Users и Roles ===
  const handleDownloadUsers = async () => {
    try {
      const response = await axios.get("/admin/export-users", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "db_ru_even_backup_users.json";
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      const message = error.response?.data
        ? await error.response.data.text()
        : "Не удалось скачать пользователей";
      alert("Ошибка: " + message);
    }
  };

  // === Скачать: Pairs (корпус) ===
  const handleDownloadPairs = async () => {
    try {
      const response = await axios.get("/admin/export-pairs", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "db_ru_even_corpus_backup.json";
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      const message = error.response?.data
        ? await error.response.data.text()
        : "Не удалось скачать корпус";
      alert("Ошибка: " + message);
    }
  };

  // === Загрузка списка пользователей (только для админа) ===
  useEffect(() => {
    const loadUsers = async () => {
      if (!role || role !== "admin") return;

      setLoadingUsers(true);
      try {
        const response = await axios.get("/admin/export-users", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        setUsers(response.data.users || []);
      } catch (error) {
        console.error("Ошибка загрузки пользователей:", error);
        alert("Не удалось загрузить список пользователей");
      } finally {
        setLoadingUsers(false);
      }
    };

    loadUsers();
  }, [role]);

  // === Импорт XLSX ===
  const handleImportXLSX = async (e) => {
    const fileInput = e.target;
    const file = fileInput.files[0];
    if (!file) return;
    if (!selectedUserEmail) {
      alert("Выберите пользователя, от имени которого добавить пары");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("added_by_email", selectedUserEmail);

    try {
      const response = await axios.post("/admin/import-pairs", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          // ⚠️ Не указываем 'Content-Type' — его должен установить браузер (с boundary)
        },
      });

      alert(response.data.message);
      fileInput.value = ""; // Сброс
    } catch (error) {
      const message = error.response?.data?.detail || "Ошибка импорта";
      alert("Ошибка: " + message);
      fileInput.value = "";
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="profile-page">
      <h2>Профиль пользователя</h2>
      <div className="profile-info">
        <p><strong>Логин:</strong> {email}</p>
      </div>

      {role === "admin" && (
        <div>
          <button onClick={handleDownloadKPI} className="download-db-button">
            📥 Скачать копию БД: <b>KPI и Pages</b>
          </button>
          <br /><br />
          <button onClick={handleDownloadUsers} className="download-db-button">
            📥 Скачать копию БД: <b>Пользователи и Роли</b>
          </button>
          <br /><br />
          <button onClick={handleDownloadPairs} className="download-db-button">
            📥 Скачать языковой корпус: <b>Пары предложений</b>
          </button>
          <br /><br />

          {/* === Выбор пользователя === */}
          <div className="import-section">
            <label>
              <strong>Добавить пары от имени:</strong>
              {loadingUsers ? (
                <p>Загрузка пользователей...</p>
              ) : (
                <select
                  value={selectedUserEmail}
                  onChange={(e) => setSelectedUserEmail(e.target.value)}
                  className="user-select"
                >
                  {users.map((user) => (
                    <option key={user.id} value={user.email}>
                      {user.email} ({user.role})
                    </option>
                  ))}
                </select>
              )}
            </label>
          </div>

          {/* === Загрузка XLSX === */}
          <div className="import-upload">
            <input
              type="file"
              accept=".xlsx"
              onChange={handleImportXLSX}
              style={{ display: "none" }}
              id="xlsx-upload"
            />
            <label htmlFor="xlsx-upload" className="download-db-button">
              📤 Загрузить XLSX: <b>Пары предложений</b>
            </label>
          </div>
          <br /><br />
        </div>
      )}

      <button onClick={handleLogout} className="logout-button">
        Выйти
      </button>
      <p>Версия сайта v{APP_VERSION} (сборка: {BUILD_DATE})</p>
    </div>
  );
}
