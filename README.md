# Kotoba Lyric Studio

単語をいくつか入力して、Suno AIに貼りやすいタグ付き歌詞を作るWebアプリです。

## 使い方

`index.html` をブラウザで開くと、そのまま使えます。

## 手元で起動

```bash
npm install
npm run dev
```

表示されたURLをブラウザで開きます。

## 公開

### Netlify

1. このフォルダをGitHubにアップロードします。
2. Netlifyで「Add new site」からリポジトリを選びます。
3. Build commandは空欄、Publish directoryは `.` にします。

### Vercel

1. このフォルダをGitHubにアップロードします。
2. Vercelで「New Project」からリポジトリを選びます。
3. Framework Presetは「Other」、Build Commandは空欄で公開できます。

## ファイル

- `index.html`: 画面
- `styles.css`: デザイン
- `script.js`: 歌詞生成と構成操作
- `manifest.webmanifest`: ホーム画面追加用のアプリ情報
