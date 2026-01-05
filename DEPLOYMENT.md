# 🚀 Деплой фронтенда на GitHub Pages

Это руководство поможет вам задеплоить React-приложение на GitHub Pages.

---

## 🔧 Шаг 1: Подготовка

### Убедитесь, что у вас есть

- Аккаунт на [GitHub](https://github.com)
- Репозиторий `writepairs-frontend` (публичный)
- Установленный `git` и `npm`

---

## 📦 Шаг 2: Настройка проекта

### 2.1 Откройте `package.json` и добавьте:

```json
{
  "name": "write_pairs",
  "version": "1.1.0",
  "description": "Параллельный корпус русский ↔ эвенский",
  "private": true,
  "dependencies": {
    "@testing-library/dom": "^10.4.1",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^13.5.0",
    "axios": "^1.13.2",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-icons": "^5.5.0",
    "react-router-dom": "^7.9.4",
    "react-scripts": "5.0.1",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}
```

### 2.2 Установите gh-pages

```bash
npm install gh-pages --save-dev
```

---

## 🌐 Шаг 3: Настройка API

Откройте src/config.js:

```js
const API_BASE_URL = 'https://ваш-публичный-ип:ваш-порт';
export default API_BASE_URL;
```


⚠️ Убедитесь, что бэкенд:

- Доступен по публичному IP
- Разрешает CORS с https://ваш-пользователь.github.io


## 🚀 Шаг 4: Деплой на GitHub Pages

### 4.1 Соберите и задеплойте
```bash
npm run deploy
```

### 4.2 Готово!
Через 1–2 минуты сайт будет доступен по адресу:

https://ваш-пользователь.github.io/writepairs-frontend

---

## 🔄 Шаг 5: Обновление

После изменений:

```bash
git add .
git commit -m "Обновление фронтенда"
git push origin main
npm run deploy
```


---


## 🛠️ Устранение неполадок

### Проблема: CORS ошибки

**Решение:** Убедитесь, что бэкенд разрешает:

```python
origin: "https://ваш-пользователь.github.io"
```

### Проблема: Страница открылась, но нет данных

**Решение:**
Проверьте, доступен ли API: curl https://ваш-ип:порт/api/pairs  
Проверьте консоль браузера (F12 → Console, Network)
