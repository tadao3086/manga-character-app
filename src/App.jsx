import React, { useState, useEffect } from 'react';
import CharacterForm from './components/CharacterForm';
import PreviewPanel from './components/PreviewPanel';
import { Sparkles } from 'lucide-react';

const themeMap = {
  '少年漫画': 'theme-shonen',
  '女性向け': 'theme-shojo',
  '青年漫画': 'theme-seinen',
};

function App() {
  const [characterData, setCharacterData] = useState({
    targetAudience: '少年漫画',
    mangaStyle: '',
    name: '',
    hair: '',
    eyes: '',
    expression: '',
    outfit: '',
    personality: '',
    age: '',
    role: '',
    likes: '',
    dislikes: '',
    catchphrase: '',
    voice: '',
    extra: ''
  });

  // テーマクラスをbodyに適用
  useEffect(() => {
    const body = document.body;
    // 既存のテーマクラスを全て除去
    Object.values(themeMap).forEach(cls => body.classList.remove(cls));
    // 新しいテーマクラスを適用
    const themeClass = themeMap[characterData.targetAudience];
    if (themeClass) {
      body.classList.add(themeClass);
    }
  }, [characterData.targetAudience]);

  return (
    <div className="app-container">
      <header className="header">
        <h1>
          <Sparkles size={32} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '8px' }} color="currentColor" />
          AI Manga Character Settings
        </h1>
        <p>AIマンガ生成のためのキャラクター設定・プロンプト作成サポートアプリ</p>
      </header>

      <main style={{ display: 'contents' }}>
        <CharacterForm data={characterData} onChange={setCharacterData} />
        <PreviewPanel data={characterData} />
      </main>
    </div>
  );
}

export default App;

