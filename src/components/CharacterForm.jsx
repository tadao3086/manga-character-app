import React from 'react';
import { User, Sparkles, Wand2, Paintbrush } from 'lucide-react';
import { getRandomSample } from '../utils/sampleCharacters';

const mangaStylesData = {
  "少年漫画": [
    { name: "熱血・ダイナミック系", desc: "荒々しい太線、極端なパース、多用される集中線やスピード線", effect: "逆境を跳ね返すカタルシスと圧倒的な迫力" },
    { name: "王道ファンタジー・ポップ系", desc: "丸みのある親しみやすい線、明るくクリアなトーンワーク", effect: "冒険のワクワク感とキャラクターの魅力の強調" },
    { name: "スタイリッシュ・ダーク系", desc: "細くシャープな線、黒ベタ・網点トーンによる強い明暗", effect: "都会的・退廃的な雰囲気の構築" },
    { name: "劇画・リアル肉体志向系", desc: "骨格や筋肉の写実的描写、ハッチングでの陰影", effect: "重厚感とヒリヒリとした緊張感、泥臭さ" },
    { name: "クリーン・日常コメディ系", desc: "線の太さが均一、余白を活かした白く見やすい画面構成", effect: "キャラクターの表情の豊かさや日常のユーモア" }
  ],
  "女性向け": [
    { name: "キラキラ・王道ロマンス系", desc: "瞳の多重ハイライト、繊細な髪、花や星などの効果トーン", effect: "恋の陶酔感、憧れ、キャラクターの美しさ" },
    { name: "淡麗・ファッショナブル系", desc: "流麗な極細の線、ファッション誌のような洗練された構図と余白", effect: "詩的な心情描写とスタイリッシュさ" },
    { name: "ふんわり・エッセイ風", desc: "鉛筆や水彩調の柔らかい主線、2〜3頭身のデフォルメ", effect: "リラックス感、温かみ、日常の哀愁への共感" },
    { name: "美麗・ゴシックファンタジー", desc: "緻密な装飾、トーン削りによる光と影の移ろい", effect: "耽美的・幻想的で、どこか影のある世界観" },
    { name: "等身大・リアル生活共感系", desc: "記号的表現の排除、生活感のある部屋、視線や口元の微細な変化", effect: "複雑な感情の機微に対する深い共感" }
  ],
  "青年漫画": [
    { name: "超細密・ハイパーリアリズム", desc: "写真のようなパース、質感やシワまで描き切る圧倒的密度の描き込み", effect: "圧倒的な説得力による強制的な没入" },
    { name: "ラフ・空気感（シネマティック）", desc: "ざっくりとした生きた線、トーンに頼らず線の重なりで描く陰影", effect: "生々しい空気感やインディーズ映画のような寂寥感" },
    { name: "陰影強調・ノワール系", desc: "黒の面積が極端に多い画面、光と深い影の強いコントラスト", effect: "不穏でざらついた心理の視覚化" },
    { name: "ポップ・シュールコメディ", desc: "記号的でシンプルなキャラと、無駄に緻密でリアルな背景", effect: "絵柄の落差自体を装置とした不条理なギャグ" },
    { name: "肉感・生命力（ダイナミズム）", desc: "官能的な肉体美、汗・血・汚れなどの生々しく力強い筆致", effect: "生き物としての躍動感や極限状態のリアリティ" }
  ]
};

const CharacterForm = ({ data, onChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const handleRandomize = () => {
    const sample = getRandomSample();
    // 現在のtargetAudienceとmangaStyleは保持する
    onChange({ ...data, ...sample });
  };

  return (
    <div className="glass-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
        <h2 className="panel-title" style={{ margin: 0, borderBottom: 'none', paddingBottom: 0 }}>
          <User size={24} color="var(--accent-color)" />
          設定入力
        </h2>
        <button className="btn btn-secondary" style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.9rem' }} onClick={handleRandomize}>
          <Wand2 size={16} /> サンプル入力
        </button>
      </div>

      <div className="section-divider" style={{ marginTop: 0 }}><Paintbrush size={18} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '4px' }} />作画テイスト (スタイル)</div>
      
      {/* Target Audience Tabs */}
      <div className="tabs">
        {Object.keys(mangaStylesData).map(audience => (
          <button
            key={audience}
            className={`tab-btn ${data.targetAudience === audience ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onChange({ ...data, targetAudience: audience, mangaStyle: '' });
            }}
          >
            {audience}
          </button>
        ))}
      </div>

      {/* Styles Grid */}
      <div className="style-grid">
        {mangaStylesData[data.targetAudience || '少年漫画']?.map(style => (
          <div 
            key={style.name}
            className={`style-card ${data.mangaStyle === style.name ? 'selected' : ''}`}
            onClick={() => onChange({ ...data, mangaStyle: style.name })}
          >
            <div className="style-name">{style.name}</div>
            <div className="style-desc">{style.desc}</div>
            <div className="style-effect">{style.effect}</div>
          </div>
        ))}
      </div>

      <form>
        <div className="section-divider">1. 基本情報</div>
        <div className="form-group">
          <label className="form-label">名前</label>
          <input type="text" className="form-input" name="name" value={data.name} onChange={handleChange} placeholder="例: 空木 ひより" />
        </div>
        <div className="form-group">
          <label className="form-label">年齢層のイメージ</label>
          <input type="text" className="form-input" name="age" value={data.age} onChange={handleChange} placeholder="例: 中学生〜高校生くらい" />
        </div>

        <div className="section-divider">2. 視覚的特徴 (画像生成で重要)</div>
        <div className="form-group">
          <label className="form-label">髪型・髪色</label>
          <input type="text" className="form-input" name="hair" value={data.hair} onChange={handleChange} placeholder="例: ミントブルーのショートボブ、パッツン前髪" />
        </div>
        <div className="form-group">
          <label className="form-label">目</label>
          <input type="text" className="form-input" name="eyes" value={data.eyes} onChange={handleChange} placeholder="例: 丸く大きな目" />
        </div>
        <div className="form-group">
          <label className="form-label">基本の表情</label>
          <input type="text" className="form-input" name="expression" value={data.expression} onChange={handleChange} placeholder="例: 笑顔で目を細めている" />
        </div>
        <div className="form-group">
          <label className="form-label">服装</label>
          <textarea className="form-textarea" name="outfit" value={data.outfit} onChange={handleChange} placeholder="例: 深い青緑色のオーバーサイズスウェット、明るいグレーのプリーツスカート" />
        </div>

        <div className="section-divider">3. 内面・設定 (LLMによる物語生成で重要)</div>
        <div className="form-group">
          <label className="form-label">性格</label>
          <input type="text" className="form-input" name="personality" value={data.personality} onChange={handleChange} placeholder="例: おおらか・明るい・ちょっとおっとり" />
        </div>
        <div className="form-group">
          <label className="form-label">物語内での役割</label>
          <input type="text" className="form-input" name="role" value={data.role} onChange={handleChange} placeholder="例: 主人公の妹分ポジション、ムードメーカー" />
        </div>
        <div className="form-group">
          <label className="form-label">好きなもの</label>
          <input type="text" className="form-input" name="likes" value={data.likes} onChange={handleChange} placeholder="例: クッキー作り、散歩" />
        </div>
        <div className="form-group">
          <label className="form-label">苦手なこと</label>
          <input type="text" className="form-input" name="dislikes" value={data.dislikes} onChange={handleChange} placeholder="例: 怒られること、人混み" />
        </div>
        <div className="form-group">
          <label className="form-label">口癖</label>
          <input type="text" className="form-input" name="catchphrase" value={data.catchphrase} onChange={handleChange} placeholder="例: えへへ〜" />
        </div>
        <div className="form-group">
          <label className="form-label">声のイメージ</label>
          <input type="text" className="form-input" name="voice" value={data.voice} onChange={handleChange} placeholder="例: 優しくて少し抜けた、癒し系の声" />
        </div>
        
        <div className="section-divider">4. その他</div>
        <div className="form-group">
          <label className="form-label">特殊能力・武器・備考など</label>
          <textarea className="form-textarea" name="extra" value={data.extra} onChange={handleChange} placeholder="例: 無意識に主人公を支えるタイプのヒロイン候補" />
        </div>
      </form>
    </div>
  );
};

export default CharacterForm;
