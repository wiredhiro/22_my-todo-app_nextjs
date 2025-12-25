# My Todo App

Next.js で作成したシンプルな Todo アプリケーションです。

## 技術スタック

- **Next.js 15** (Pages Router)
- **React 19** (RC)
- **TypeScript**
- **Tailwind CSS**

## 機能

- Todo の追加
- Todo の完了/未完了の切り替え
- Todo の削除

## プロジェクト構成

```
src/
├── pages/
│   └── index.tsx          # メインページ
├── components/
│   ├── TodoForm.tsx       # Todo追加フォーム
│   └── TodoList.tsx       # Todo一覧表示
├── hooks/
│   └── useTodoStore.ts    # 状態管理カスタムフック
└── types.ts               # 型定義
```

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

[http://localhost:3000](http://localhost:3000) をブラウザで開いてください。

## スクリプト

| コマンド | 説明 |
|---------|------|
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 本番用ビルドを作成 |
| `npm start` | 本番サーバーを起動 |
| `npm run lint` | ESLint でコードをチェック |
