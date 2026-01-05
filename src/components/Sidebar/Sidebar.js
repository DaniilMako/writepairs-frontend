// frontend/src/components/Sidebar/Sidebar.js
import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Sidebar.css";

// Импорт иконок
import { FaDatabase, FaBook, FaEdit, FaList, FaUser, FaSignInAlt, FaUserPlus, FaCode, FaChartBar, FaSignOutAlt } from "react-icons/fa";
import { MdTranslate } from "react-icons/md";

const Sidebar = ({ isAuthenticated, role, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  // Определяем, активна ли ссылка
  const isActive = (path) => location.pathname === path;

  // Мобильная нижняя панель навигации
  const MobileNav = () => (
    <nav className="mobile-bottom-nav">
      <NavLink to="/description" className={isActive("/description") ? "active" : ""}>
        <FaBook />
        <span>О проекте</span>
      </NavLink>
      <NavLink to="/translator" className={isActive("/translator") ? "active" : ""}>
        <MdTranslate />
        <span>🚫Переводчик🚫</span>
      </NavLink>
      <NavLink to="/pairs" className={isActive("/pairs") ? "active" : ""}>
        <FaList />
        <span>Пары</span>
        <span>предложений</span>
      </NavLink>
      {/* <NavLink to="/sentenceform" className={isActive("/sentenceform") ? "active" : ""}>
        <FaEdit />
        <span>Записать</span>
      </NavLink> */}

      {role === "admin" && (
        <NavLink to="/api" onClick={handleLinkClick}>
          <FaCode />
          <span>API</span>
          </NavLink>
      )}
      {role === "admin" && (
        <NavLink to="/stats" onClick={handleLinkClick}>
          <FaDatabase />
          <span>Статистика</span>
          </NavLink>
      )}
      
      {isAuthenticated ? (
        <NavLink to="/profile" className={isActive("/profile") ? "active" : ""}>
          <FaUser />
          <span>Профиль</span>
        </NavLink>
      ) : (
        <NavLink to="/login" className={isActive("/login") ? "active" : ""}>
          <FaSignInAlt />
          <span>Войти</span>
        </NavLink>
      )}
    </nav>
  );

  return (
    <>
      {/* Всегда отображаем верхнее меню (скрывается на мобильных) */}
      <header className="sidebar-header">
        <div className="sidebar-brand">
          <h1>Русско-эвенский корпус</h1>
        </div>

        {/* Бургер-иконка — только на мобильных, если не используем нижнюю панель */}
        {/* <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? "✖" : "☰"}
        </button> */}

        {/* Выпадающее меню (только на мобильных) */}
      {/* Навигация */}
        <nav className={isMenuOpen ? "nav-mobile open" : "nav-mobile"}>
          <ul>
            <li><NavLink to="/description" onClick={handleLinkClick}>🚩 О проекте</NavLink></li>
            <li><NavLink to="/translator" onClick={handleLinkClick}>🗣️Переводчик (заглушка/макет)</NavLink></li>
            {/* <li><NavLink to="/main" onClick={handleLinkClick}>📛 Описание</NavLink></li>
            <li><NavLink to="/conclusion" onClick={handleLinkClick}>🏁 Заключение</NavLink></li> */}
            {/* <li><NavLink to="/sentenceform" onClick={handleLinkClick}>✍️ Записать пары предложений</NavLink></li> */}
            {/* <li><NavLink to="/sentencelist" onClick={handleLinkClick}>📝 Мои пары предложений</NavLink></li> */}
            <li><NavLink to="/pairs" onClick={handleLinkClick}>📝 Пары предложений</NavLink></li>

            {role === "admin" && (
              <li><NavLink to="/api" onClick={handleLinkClick}>🌐 API</NavLink></li>
            )}
            {role === "admin" && (
              <li><NavLink to="/stats" onClick={handleLinkClick}>📊 Статистика</NavLink></li>
            )}

            {!isAuthenticated ? (
              <li><NavLink to="/login" onClick={handleLinkClick}>👤 Войти</NavLink></li>
            ) : (
              <li><NavLink to="/profile" onClick={handleLinkClick}>🧍 Профиль</NavLink></li>
            )}
          </ul>
        </nav>
      </header>

      {/* Нижняя панель — только на мобильных */}
      <MobileNav />
    </>
  );
};

export default Sidebar;
