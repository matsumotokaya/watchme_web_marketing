# WatchMe Corporate Site

WatchMe AI音声分析プラットフォームのコーポレートサイト

## 🚀 技術スタック

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Vercel** (ホスティング)

## 📦 開発環境

```bash
# 依存関係インストール
npm install

# 開発サーバー起動
npm run dev
# http://localhost:3000

# ビルド
npm run build

# 本番サーバー起動
npm start
```

## 🌐 デプロイ

GitHubにプッシュすると自動的にVercelにデプロイされます。

```bash
git add .
git commit -m "update"
git push origin main
```

**デプロイURL**: https://watchme-web-marketing.vercel.app

## 📁 構成

```
corporate-site/
├── app/
│   ├── layout.tsx          # 共通レイアウト
│   ├── page.tsx            # トップページ
│   ├── company/page.tsx    # 会社概要
│   ├── privacy/page.tsx    # プライバシーポリシー
│   └── terms/page.tsx      # 利用規約
├── components/
│   ├── Header.tsx          # ヘッダー（モバイルメニュー含む）
│   ├── Footer.tsx          # フッター
│   └── HeroParallax.tsx    # パララックス効果
└── public/images/          # 画像アセット
```

## ✨ 主な機能

- ヒーローセクションのパララックス効果
- スクロール連動すりガラスヘッダー
- モバイルハンバーガーメニュー（×アニメーション）
- レスポンシブデザイン

## 🔧 インフラ

- **ホスティング**: Vercel
- **リポジトリ**: GitHub (`matsumotokaya/watchme_web_marketing`)
- **ドメイン**: Vercel管理
- **CI/CD**: GitHub → Vercel自動デプロイ

## お役立ち情報の更新（/resources）

5言語共通の掲載内容は `lib/resources.json` に手動で記入する。タイトルは日本語の原題のまま。RSS・API・CMSの設定は不要。

- 最新動画は `video` の `id`（YouTube URLの v= の値）と `title` を差し替え、サムネイルを `public/images/resources/<id>.jpg` に置く。埋め込み可能であることを確認する。クリック後にYouTubeのプレイヤーを読み込む。
- noteは `articles` の先頭に `id`（WKFLの記事URL末尾の n から始まる文字列）、`title`、`date`（日本の公開日 YYYY-MM-DD）を追加する。表示順は配列順。記事の見出し画像を `public/images/resources/<id>.png` に置く。使用権のある画像を使い、形式と拡張子を合わせる。
- `npm run build` 後にPCとスマートフォンで見出し・画像・プレイヤー・外部リンクを確認し、通常のリリース手順で反映する。
