// src/i18n.ts
import { useState, useEffect } from 'react';

type Language = 'ru' | 'even';

const translations = {
  ru: {
    title: 'Параллельный корпус',
    subtitle: 'Русский ↔ Эвенский',
    add: 'Добавить пару💾',
    russian: 'Русский',
    even: 'Эвенский',
    password: 'Пароль',
    login: 'Войти',
    logout: 'Выйти',
    admin: 'Админ',
    adminPanel: 'Админ-панель',
    noPairs: 'Пока нет ни одной пары. Добавьте первую!',
    fillAll: 'Заполните оба поля',
    saveError: 'Ошибка при сохранении',
    saving: 'Сохраняем...',
    sessionExpired: 'Сессия истекла. Перенаправляем на вход...',
    loginToAdd: 'Войдите, чтобы добавлять пары',
    russianPlaceholder: 'Введите предложение на русском, например:\nПривет, мир!',
    evenPlaceholder: 'Введите предложение на эвенском, например:\nДорова, буг!',
    myPairs: 'Мои пары',
    actions: 'Действия',
    edit: 'Редактировать',
    delete: 'Удалить',
    deleting: 'Удаляем...',
    save: 'Сохранить',
    date: 'Дата',
    cancel: 'Отмена',
    confirmDelete: 'Вы уверены, что хотите удалить эту пару?',
    deleteError: 'Ошибка при удалении',
    saveToSee: 'Сохраняйте пары, чтобы они отображались здесь',
    username: 'Имя пользователя',
  },
  even: {
    title: 'Параллельный корпус',
    subtitle: 'Русский ↔ Эвенский',
    add: 'Добавить пару',
    russian: 'Русский',
    even: 'Эвенский',
    password: 'Пароль',
    login: 'Войти',
    logout: 'Выйти',
    admin: 'Админ',
    adminPanel: 'Админ-панель',
    noPairs: 'Пока нет ни одной пары. Добавьте первую!',
    fillAll: 'Заполните оба поля',
    saveError: 'Ошибка при сохранении',
    saving: 'Сохраняем...',
    sessionExpired: 'Сессия истекла. Перенаправляем на вход...',
    loginToAdd: 'Войдите, чтобы добавлять пары',
    russianPlaceholder: 'Введите предложение на русском',
    evenPlaceholder: 'Введите предложение на эвенском',
    myPairs: 'Мои пары',
    actions: 'Действия',
    edit: 'Редактировать',
    delete: 'Удалить',
    deleting: 'Удаляем...',
    save: 'Сохранить',
    date: 'Дата',
    cancel: 'Отмена',
    confirmDelete: 'Вы уверены, что хотите удалить эту пару?',
    deleteError: 'Ошибка при удалении',
    saveToSee: 'Сохраняйте пары, чтобы они отображались здесь',
    username: 'Имя пользователя',
  }
};

export function useI18n() {
  const [lang, setLang] = useState<Language>('ru');

  useEffect(() => {
    const saved = localStorage.getItem('lang') as Language;
    if (saved) setLang(saved);
  }, []);

  const toggle = () => {
    const newLang = lang === 'ru' ? 'even' : 'ru';
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  return {
    t: translations[lang],
    lang,
    toggleLang: toggle
  };
}
