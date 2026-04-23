// 簡易的な翻訳・プロンプト生成ロジック
// 本来は外部API（DeepL等）を使いますが、今回は簡易的にフォーマットします。

export const generatePrompt = (data) => {
  let yaml = `prompt:
  quality: "illustration, flat, anime coloring, no shading"
  subject: "1girl, solo"`;

  if (data.mangaStyle) {
    const stylePrompt = getStylePrompt(data.mangaStyle);
    if (stylePrompt) yaml += `\n  style: "${stylePrompt}"`;
  }

  const hair = translateToPrompt(data.hair);
  const eyes = translateToPrompt(data.eyes);
  const expression = translateToPrompt(data.expression);
  const outfit = translateToPrompt(data.outfit);
  const extra = translateToPrompt(data.extra);

  if (hair || eyes || expression || outfit) {
    yaml += `\n  appearance:`;
    if (hair) yaml += `\n    hair: "${hair} hair"`;
    if (eyes) yaml += `\n    eyes: "${eyes} eyes"`;
    if (expression) yaml += `\n    expression: "${expression}"`;
    if (outfit) yaml += `\n    outfit: "${outfit}"`;
  }

  if (extra) {
    yaml += `\n  extra: "${extra}"`;
  }

  return yaml;
};

// スタイル名からプロンプトへのマッピング
const getStylePrompt = (styleName) => {
  const styles = {
    // 少年漫画
    "熱血・ダイナミック系": "shonen manga style, hot-blooded, dynamic, thick bold lines, intense action lines, extreme perspective",
    "王道ファンタジー・ポップ系": "classic fantasy manga style, pop, round friendly lines, bright clear tones, adventure",
    "スタイリッシュ・ダーク系": "stylish dark manga style, sharp thin lines, strong chiaroscuro, heavy black ink, halftone dots",
    "劇画・リアル肉体志向系": "gekiga style, realistic body proportions, highly detailed muscles, crosshatching shading, gritty, intense",
    "クリーン・日常コメディ系": "clean daily comedy manga style, uniform line weight, plenty of white space, simple expressive faces",
    
    // 女性向け
    "キラキラ・王道ロマンス系": "shojo manga style, classic romance, sparkling, multiple highlights in eyes, delicate hair, flower and star screentones, ethereal",
    "淡麗・ファッショナブル系": "fashionable elegant manga style, flowing ultra-thin lines, fashion magazine composition, sophisticated, poetic",
    "ふんわり・エッセイ風": "soft essay manga style, pencil sketch, watercolor style, chibi, deformed, simple background, cozy, relaxing",
    "美麗・ゴシックファンタジー": "gothic fantasy manga style, beautiful, intricate decorations, lace details, screentone scraping for light and shadow, dark fantasy",
    "等身大・リアル生活共感系": "realistic slice-of-life manga style, subtle expressions, detailed living space, authentic, emotional depth",

    // 青年漫画
    "超細密・ハイパーリアリズム": "seinen manga style, hyper-realism, ultra-detailed, photorealistic perspective, intricate textures, immersive",
    "ラフ・空気感（シネマティック）": "rough atmospheric manga style, cinematic, loose lively lines, overlapping lines for shading, indie film vibe",
    "陰影強調・ノワール系": "noir manga style, heavy shadows, high contrast, stark black and white, suspense, gritty psychological",
    "ポップ・シュールコメディ": "pop surreal comedy manga style, simple cartoonish characters, highly detailed realistic backgrounds, juxtaposition",
    "肉感・生命力（ダイナミズム）": "dynamic vitality manga style, fleshy, sensual anatomy, raw powerful brushstrokes, sweat and blood, extreme survival"
  };
  return styles[styleName] || "";
};

// 非常に簡易的なマッピング（実際はよりリッチな辞書が必要）
const dictionary = {
  "ミントブルー": "mint blue",
  "ショートボブ": "short bob",
  "ボブ": "bobbed",
  "パッツン": "blunt bangs",
  "笑顔": "smile",
  "目を細める": "closed eyes",
  "スウェット": "sweatshirt",
  "プリーツスカート": "pleated skirt",
  "ティール": "teal",
  "ハイソックス": "knee-high socks",
  "ブーツ": "boots",
  "黒髪": "black",
  "白髪": "white",
  "ツインテール": "twintails",
  "うさ耳": "bunny ears",
  "セーラー服": "school uniform",
  "泣き顔": "crying",
  "怒り顔": "angry",
  "ジト目": "half-closed eyes",
};

const translateToPrompt = (text) => {
  if (!text) return "";
  let result = text;
  
  // 辞書ベースの置換
  Object.keys(dictionary).forEach(key => {
    // 日本語のキーワードが含まれていたら英語に変換
    if (result.includes(key)) {
      result = result.replace(new RegExp(key, 'g'), dictionary[key]);
    }
  });

  // 完全な翻訳ではないので、そのまま出力される場合もありますが、
  // プロンプト風（カンマ区切り）に少し整形します。
  return result.replace(/、/g, ", ").replace(/。/g, "");
};

export const generateMarkdownSheet = (data) => {
  return `### 💠キャラクターの外見

- **髪型・髪色**：  
  ${data.hair || '未設定'}

- **表情・目**：  
  ${data.expression || '未設定'} / ${data.eyes || '未設定'}

- **服装**：  
  ${data.outfit || '未設定'}

---

### 💡キャラクターの印象

- **作画テイスト (ターゲット層)**：  
  ${data.mangaStyle ? `${data.mangaStyle} (${data.targetAudience})` : '未設定'}

- **性格**：  
  ${data.personality || '未設定'}

- **年齢層のイメージ**：  
  ${data.age || '未設定'}

- **役割例（物語内）**：  
  ${data.role || '未設定'}

---

### 🎨ビジュアルから連想される設定例

| 項目 | 内容 |
|------|------|
| 名前 | ${data.name || '未設定'} |
| 好きなもの | ${data.likes || '未設定'} |
| 苦手なこと | ${data.dislikes || '未設定'} |
| 口癖 | 「${data.catchphrase || '未設定'}」 |
| 声のイメージ | ${data.voice || '未設定'} |
${data.extra ? `| 備考 | ${data.extra} |` : ''}

---
**画像生成AI用プロンプト (参考)**
\`\`\`yaml
${generatePrompt(data)}
\`\`\`
`;
};
