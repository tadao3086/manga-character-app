import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { generateMarkdownSheet } from '../utils/PromptGenerator';

const PreviewPanel = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const markdown = generateMarkdownSheet(data);

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      
      // Toast notification trigger could be added here
      const toast = document.getElementById('toast');
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
      }
    });
  };

  return (
    <div className="glass-panel">
      <h2 className="panel-title">プレビュー & 出力</h2>
      
      <div className="preview-content">
        <pre>{markdown}</pre>
      </div>

      <button className="btn" onClick={handleCopy}>
        {copied ? <Check size={18} /> : <Copy size={18} />}
        {copied ? 'コピーしました！' : 'マークダウンをコピー'}
      </button>

      <div id="toast" className="toast">
        <Check size={18} /> クリップボードにコピーしました
      </div>
    </div>
  );
};

export default PreviewPanel;
