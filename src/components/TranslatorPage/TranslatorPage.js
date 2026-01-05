// frontend/src/components/TranslatorPage/TranslatorPage.js
import { useState, useRef } from 'react';
import { useI18n } from '../../i18n.ts';
import './TranslatorPage.css';

export default function TranslatorPage() {
  const { t } = useI18n();
  const [inputLang, setInputLang] = useState('ru'); // 'ru' или 'eve'
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  // 🔗 Привяжем ref к textarea
  const textareaRef = useRef(null);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    // 🔜 Здесь будет вызов API нейросети
    // Пока — заглушка
    setTimeout(() => {
      setOutputText(
        inputLang === 'ru'
          ? 'Дорова! Онтыкан?' // Пример перевода
          : 'Привет! Как дела?'   // Обратный пример
      );
      setIsTranslating(false);
    }, 1000);
  };

  const swapLanguages = () => {
    setInputLang(inputLang === 'ru' ? 'eve' : 'ru');
    setInputText(outputText || '');
    setOutputText(inputText || '');
  };

  const clearAll = () => {
    setInputText('');
    setOutputText('');
  };

  // ✅ Вставка символа в текущую позицию курсора
  const insertChar = (char) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const newText = inputText.substring(0, start) + char + inputText.substring(end);
    setInputText(newText);

    // Перемещаем курсор после вставленного символа
    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = textarea.selectionEnd = start + char.length;
    }, 10);
  };

  // Специальные буквы эвенского алфавита
  const specialChars = ['Ӈ', 'ӈ', 'Ө', 'ө', 'Ӫ', 'ӫ'];

  return (
    <div className="translator-page">
      <div className="translator-header">
        <h1>{t.translatorTitle || 'Переводчик'}</h1>
        <p><b>ВНИМАНИЕ❗ДАННАЯ СТРАНИЦА - ЭТО ДЕМОНСТРАЦИЯ БУДУЩЕГО ПЕРЕВОДЧИКА. СЕЙЧАС ОНА НЕ РАБОТАЕТ❗</b></p>
        <p><b>ಠ╭╮ಠ</b></p>
        <p className="translator-subtitle">
          {t.translatorDesc || 'Перевод между русским и эвенским языками'}
        </p>
      </div>

      <div className="translator-container">
        {/* Левая панель — ввод */}
        <div className="input-section">
          <div className="lang-selector">
            <span className={`lang-tag ${inputLang === 'ru' ? 'active' : ''}`}>
              Русский
            </span>
            <button onClick={swapLanguages} className="swap-btn" aria-label="Поменять языки">
              ⇄
            </button>
            <span className={`lang-tag ${inputLang === 'eve' ? 'active' : ''}`}>
              Эвенский
            </span>
          </div>

          <textarea
            ref={textareaRef} // 🔗 Привязка ref
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              inputLang === 'ru'
                ? 'Введите текст на русском...\nНапример:Привет! Как дела?'
                : 'Введите текст на эвенском...'
            }
            className="text-input"
            rows={6}
          />

          {/* Кнопки специальных символов */}
          <div className="char-buttons">
            {specialChars.map((char) => (
              <button
                key={char}
                type="button"
                onClick={() => insertChar(char)}
                className="char-btn"
                aria-label={`Вставить ${char}`}
              >
                {char}
              </button>
            ))}
          </div>
        </div>

        {/* Кнопка перевода */}
        <div className="translate-controls">
          <button
            onClick={handleTranslate}
            disabled={!inputText.trim() || isTranslating}
            className="translate-btn"
          >
            {isTranslating ? (
              <span className="loading-dots">Перевожу...</span>
            ) : (
              'Перевести'
            )}
          </button>
          <button onClick={clearAll} className="clear-btn">
            Очистить
          </button>
        </div>

        {/* Правая панель — вывод */}
        <div className="output-section">
          <div className="text-output">
            {outputText || (
              <span className="placeholder">
                {t.translatorResultPlaceholder || 'Здесь появится перевод...'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Подсказка */}
      <div className="translator-footer">
        <p>
          ⚙️ {t.translatorFuture || 'Скоро: нейросетевой переводчик, обученный на параллельном языковом корпусе'}
        </p>
      </div>
    </div>
  );
}
