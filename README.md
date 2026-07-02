# AI活用ポートフォリオLP

透明感のある水色系デザインの、営業用プロフィール・ポートフォリオLPです。

## 使用技術

- Next.js 14（App Router）
- TypeScript
- Tailwind CSS
- Google Fonts（Zen Kaku Gothic New / Shippori Mincho B1）

## セットアップ

```bash
npm install
```

## 開発サーバー起動

```bash
npm run dev
```

`http://localhost:3000` で確認できます。

## ビルド

```bash
npm run build
npm run start   # ビルド結果の確認
```

## ディレクトリ構成

```
src/
  app/
    layout.tsx        # 全体レイアウト・フォント・SEO/OGP設定
    page.tsx          # トップページ（セクションの並び順）
    globals.css       # 共通スタイル（ガラス風カード・光のラインなど）
    icon.svg          # ファビコン
  components/         # 各セクションのコンポーネント
  content/            # ★更新するのは基本ここのJSONだけ
    profile.json         プロフィール
    badges.json          ファーストビュー下のミニバッジ
    achievements.json    実績
    skills.json          スキル
    works.json           制作事例
    certifications.json  資格・学習歴
    consultations.json   こんな相談ができます
    contacts.json        問い合わせ先
  lib/
    types.ts          # 型定義
    content.ts        # isPublic / order の共通処理
public/
  images/
    profile/          # プロフィール写真
    works/            # 制作事例の画像
    certifications/   # 資格関連の画像
    common/           # OGP画像など共通画像
```

## デプロイ（Vercel）

1. GitHubリポジトリにpush
2. Vercelでリポジトリをインポート（設定はデフォルトのままでOK）
3. デプロイ完了後、`src/app/layout.tsx` の `siteUrl` を本番URLに変更して再push

## 注意事項

- コンテンツの更新方法は `README_update.md` を参照してください
- OGP画像は `public/images/common/ogp.png`（1200×630px推奨）を置いてください
- Googleフォントを使用しているため、ビルドにはインターネット接続が必要です
