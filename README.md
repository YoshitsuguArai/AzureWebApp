# Azure + MongoDB Atlas 完全無料Webアプリ

Next.js + MongoDB Atlasを使った、完全無料で運用可能な動的Webサービスです。

## 💰 コスト

**月額: $0**

- **Azure Static Web Apps**: 無料プラン
- **MongoDB Atlas**: 無料プラン (M0 - 512MB)
- **GitHub Actions**: 無料（パブリックリポジトリ）

## 🛠️ 技術スタック

- **フロントエンド**: Next.js 15 (App Router) + TypeScript
- **スタイリング**: Tailwind CSS
- **データベース**: MongoDB Atlas (無料クラスタ)
- **ホスティング**: Azure Static Web Apps
- **CI/CD**: GitHub Actions

## 🚀 セットアップ手順

### 1. MongoDB Atlasのセットアップ

1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) にアクセスして無料アカウントを作成
2. 無料クラスタ (M0) を作成:
   - Provider: **Azure**
   - Region: 日本に最も近いリージョン（例: Singapore）
   - Cluster Tier: **M0 Sandbox (Free)**
3. Database Access で新しいユーザーを作成（ユーザー名とパスワードを記録）
4. Network Access で接続元IPを設定:
   - 開発時: 自分のIPアドレス
   - 本番: `0.0.0.0/0` (すべて許可)
5. 「Connect」→「Connect your application」で接続文字列を取得

### 2. ローカル開発環境のセットアップ

```bash
# 依存関係のインストール
npm install

# 環境変数ファイルを作成
cp .env.local.example .env.local

# .env.localファイルを編集してMONGODB_URIを設定
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/myDatabase?retryWrites=true&w=majority
```

### 3. ローカルで開発サーバーを起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認してください。

### 4. Azure Static Web Appsへのデプロイ

#### 前提条件
- GitHubアカウント
- Azureアカウント（無料で作成可能）

#### 手順

1. **GitHubリポジトリを作成してコードをプッシュ**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

2. **Azure Portalでリソースを作成**

- [Azure Portal](https://portal.azure.com/) にログイン
- 「リソースの作成」→「Static Web App」を検索
- 以下の設定で作成:
  - **サブスクリプション**: 無料試用版 or Pay-As-You-Go
  - **リソースグループ**: 新規作成
  - **名前**: 任意の名前
  - **プラン**: Free
  - **デプロイソース**: GitHub
  - GitHubアカウントを接続してリポジトリを選択
  - **ビルドプリセット**: Next.js
  - **App location**: `/`
  - **Api location**: 空欄
  - **Output location**: `.next`

3. **GitHub Secretsに環境変数を追加**

- GitHubリポジトリの「Settings」→「Secrets and variables」→「Actions」
- 以下のシークレットを追加:
  - `MONGODB_URI`: MongoDB Atlasの接続文字列
  - `AZURE_STATIC_WEB_APPS_API_TOKEN`: Azure Static Web Appsのデプロイトークン（自動生成される）

4. **デプロイの確認**

- GitHub Actionsのワークフローが自動実行されます
- 「Actions」タブで進行状況を確認
- デプロイ完了後、Azure PortalでURLを確認してアクセス

## 📁 プロジェクト構造

```
.
├── app/
│   ├── api/
│   │   └── items/
│   │       ├── route.ts          # GET/POST アイテム一覧・作成
│   │       └── [id]/
│   │           └── route.ts      # GET/PUT/DELETE 個別アイテム操作
│   ├── items/
│   │   └── page.tsx              # アイテム一覧ページ
│   ├── globals.css               # グローバルスタイル
│   ├── layout.tsx                # レイアウト
│   └── page.tsx                  # ホームページ
├── lib/
│   ├── mongodb.ts                # MongoDB接続ユーティリティ
│   └── models/
│       └── Item.ts               # Itemモデル
├── .github/
│   └── workflows/
│       └── azure-static-web-apps.yml  # CI/CD設定
├── next.config.ts                # Next.js設定
├── staticwebapp.config.json      # Azure Static Web Apps設定
└── package.json
```

## 🔌 API エンドポイント

### アイテム一覧取得
```
GET /api/items
```

### アイテム作成
```
POST /api/items
Content-Type: application/json

{
  "name": "商品名",
  "description": "商品説明",
  "price": 1000
}
```

### アイテム取得
```
GET /api/items/[id]
```

### アイテム更新
```
PUT /api/items/[id]
Content-Type: application/json

{
  "name": "更新後の商品名",
  "description": "更新後の説明",
  "price": 1500
}
```

### アイテム削除
```
DELETE /api/items/[id]
```

## 📊 無料枠の制限

### MongoDB Atlas (M0 Free Tier)
- ストレージ: 512MB
- RAM: 共有
- 接続数: 500
- **十分な制限で小〜中規模サイトに対応可能**

### Azure Static Web Apps (Free)
- 帯域幅: 100GB/月
- カスタムドメイン: 2個
- API: Azure Functionsで月100万リクエスト無料
- **個人プロジェクト・小規模ビジネスに十分**

## 🎯 次のステップ

### 機能追加の提案
- ユーザー認証（NextAuth.js）
- 画像アップロード（Azure Blob Storage）
- 検索機能（MongoDB Atlas Search）
- ページネーション
- 管理画面

### スケールアップ時の選択肢
1. **MongoDB Atlas**: M2/M5プランへアップグレード（$9/月〜）
2. **Azure Static Web Apps**: Standardプラン（$9/月）
3. **Redis Cache**: Azureキャッシュ追加でパフォーマンス向上

## 📝 開発Tips

### ローカルでの型チェック
```bash
npm run build
```

### ESLint実行
```bash
npm run lint
```

### 本番ビルドのテスト
```bash
npm run build
npm run start
```

## 🤝 コントリビューション

改善提案やバグ報告は Issue または Pull Request でお願いします！

## 📄 ライセンス

MIT License

---

**完全無料でWebサービスを構築・運用できます！** 🎉
