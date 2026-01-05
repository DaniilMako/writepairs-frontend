import { useState, useEffect } from 'react';
import SentenceForm from './SentenceForm';
import MyPairsTab from './MyPairsTab';
import SearchCorpusTab from './SearchCorpusTab';
import './PairsTabs.css';

export default function PairsPage() {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('pairsTab') || 'add';
  });

  useEffect(() => {
    localStorage.setItem('pairsTab', activeTab);
  }, [activeTab]);

  return (
    <div className="pairs-page">
      {/* Вкладки */}
      <div className="api-tabs">
        <button
          className={`tab ${activeTab === 'add' ? 'active' : ''}`}
          onClick={() => setActiveTab('add')}
          aria-pressed={activeTab === 'add'}
        >
          Добавить пару
        </button>
        <button
          className={`tab ${activeTab === 'my' ? 'active' : ''}`}
          onClick={() => setActiveTab('my')}
          aria-pressed={activeTab === 'my'}
        >
          Мои пары
        </button>
        <button
          className={`tab ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
          aria-pressed={activeTab === 'search'}
        >
          Поиск записанных пар
        </button>
      </div>

      {/* Контент */}
      <div className="api-content">
        {activeTab === 'add' && <SentenceForm />}
        {activeTab === 'my' && <MyPairsTab />}
        {activeTab === 'search' && <SearchCorpusTab />}
      </div>
    </div>
  );
}
