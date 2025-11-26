# 完全デプロイガイド - ゼロから本番環境まで

このガイドでは、アカウント作成からデプロイまでの全手順を詳しく説明します。

---

## 📋 準備するもの

- メールアドレス（Azure用、MongoDB用、GitHub用）
- クレジットカード（Azureの本人確認用 - **無料枠内なら課金されません**）
- 約30-45分の時間

---

# ステップ1: GitHubアカウント作成（約5分）

## 1-1. GitHubアカウント作成

1. https://github.com にアクセス
2. 右上の「Sign up」をクリック
3. メールアドレスを入力
4. パスワードを作成（強力なパスワードを推奨）
5. ユーザー名を決定（例: `yamada-taro`）
6. メール認証を完了

## 1-2. GitHubに新しいリポジトリを作成

1. GitHubにログイン
2. 右上の「+」→「New repository」をクリック
3. リポジトリ設定:
   - **Repository name**: `azure-mongodb-webapp`（任意の名前）
   - **Description**: `Next.js + MongoDB web application`
   - **Public** を選択（無料でGitHub Actions使用可能）
   - **Add a README file**: チェック**しない**
   - **Add .gitignore**: None
   - **Choose a license**: None
4. 「Create repository」をクリック
5. **リポジトリのURLをメモ**（例: `https://github.com/yamada-taro/azure-mongodb-webapp.git`）

---

# ステップ2: MongoDB Atlas セットアップ（約10分）

## 2-1. MongoDB Atlasアカウント作成

1. https://www.mongodb.com/cloud/atlas/register にアクセス
2. 以下の方法でサインアップ:
   - Googleアカウントでサインアップ（推奨・簡単）
   - または、メールアドレスで新規登録
3. アンケート画面が表示されたら:
   - **What is your goal?**: Learn MongoDB
   - **What type of work do you do?**: Student / Hobbyist
   - **What is your preferred language?**: JavaScript
   - 「Finish」をクリック

## 2-2. 無料クラスタの作成

### デプロイ選択
1. 「Deploy a cluster」画面が表示される
2. **M0 (Free)** プランを選択
   - 一番左の「Shared」タブを確認
   - 「M0」と書かれたプランを選択（**FREE**と表示）

### プロバイダーとリージョン選択
1. **Cloud Provider**: **Azure** を選択（重要！）
2. **Region**: 以下のいずれかを選択（日本に近い順）:
   - `Hong Kong (eastasia)` - 香港（推奨）
   - `Singapore (southeastasia)` - シンガポール
   - `Australia East (australiaeast)` - オーストラリア
3. **Cluster Name**: `Cluster0`（デフォルトのまま）
4. 「Create Deployment」をクリック

### セキュリティ設定
画面に「Security Quickstart」が表示されます:

#### ステップ1: データベースユーザー作成
1. **Username**: 任意の名前を入力（例: `webappuser`）
2. **Password**: 「Autogenerate Secure Password」をクリック
3. **パスワードを必ずコピーして保存**（メモ帳などに貼り付け）
4. 「Create User」をクリック

#### ステップ2: ネットワークアクセス設定
1. **IP Access List**:
   - 「My Local Environment」を選択
   - 「Add My Current IP Address」をクリック
   - さらに「Add a Different IP Address」をクリック
   - IP Address: `0.0.0.0/0` を入力
   - Description: `Allow all (for Azure)`
   - 「Add Entry」をクリック
2. 「Finish and Close」をクリック
3. 「Go to Databases」をクリック

## 2-3. 接続文字列の取得

1. クラスタが作成されるまで1-2分待つ（進行状況バーが表示される）
2. クラスタ名の右側にある「Connect」ボタンをクリック
3. 「Drivers」を選択
4. **Driver**: Node.js を選択
5. **接続文字列をコピー**:
   ```
   mongodb+srv://webappuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. **`<password>`を実際のパスワードに置き換える**
   - 例: `mongodb+srv://webappuser:Abc123XyZ@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
7. **この接続文字列をメモ帳に保存**（後で使用）

---

# ステップ3: ローカルでの動作確認（約5分）

## 3-1. 環境変数ファイルの作成

```bash
# .env.local.exampleをコピーして.env.localを作成
cp .env.local.example .env.local
```

Windowsの場合:
```cmd
copy .env.local.example .env.local
```

## 3-2. .env.localを編集

1. エディタで `c:\webapp\.env.local` を開く
2. MongoDB接続文字列を貼り付け:
   ```
   MONGODB_URI=mongodb+srv://webappuser:Abc123XyZ@cluster0.xxxxx.mongodb.net/webapp?retryWrites=true&w=majority
   ```
   ※ 必ず実際の接続文字列に置き換えてください
3. 保存

## 3-3. 開発サーバーの起動

```bash
# 開発サーバーを起動
npm run dev
```

## 3-4. 動作確認

1. ブラウザで http://localhost:3000 を開く
2. ホームページが表示されることを確認
3. 「アイテム一覧」ボタンをクリック
4. 「新規作成」ボタンからアイテムを追加
5. アイテムが正常に作成・表示されることを確認

**✅ ローカルで動作すれば、MongoDB接続は成功です！**

---

# ステップ4: Azureアカウント作成（約10分）

## 4-1. Azureアカウントの作成

1. https://azure.microsoft.com/ja-jp/free/ にアクセス
2. 「無料で始める」をクリック
3. Microsoftアカウントでサインイン（なければ作成）
4. 個人情報を入力:
   - 国/地域: 日本
   - 名前、電話番号
   - メールアドレス（確認用）
5. 本人確認:
   - 電話番号でSMS認証
   - クレジットカード情報入力（**本人確認のみ、無料枠内なら課金されません**）
6. 同意書にチェックして「サインアップ」

## 4-2. Azure Portalへアクセス

1. https://portal.azure.com にアクセス
2. サインインすると管理画面が表示される

---

# ステップ5: GitHubにコードをプッシュ（約5分）

ターミナル（コマンドプロンプト）で以下を実行:

```bash
# Gitリポジトリを初期化
git init

# 全ファイルをステージング
git add .

# 初回コミット
git commit -m "Initial commit: Next.js + MongoDB Atlas webapp"

# デフォルトブランチをmainに変更
git branch -M main

# GitHubリポジトリを追加（URLは自分のリポジトリに置き換え）
git remote add origin https://github.com/あなたのユーザー名/azure-mongodb-webapp.git

# GitHubにプッシュ
git push -u origin main
```

### プッシュ時の認証

GitHubのユーザー名とパスワードを求められます:
- **Username**: GitHubのユーザー名
- **Password**: **Personal Access Token**が必要（パスワードは使えません）

#### Personal Access Tokenの作成

1. GitHub → 右上のアイコン → Settings
2. 左メニュー最下部 → Developer settings
3. Personal access tokens → Tokens (classic)
4. Generate new token → Generate new token (classic)
5. Note: `Azure Deploy Token`
6. Expiration: 90 days
7. **Select scopes**: `repo` にチェック
8. Generate token
9. **トークンをコピー**（一度しか表示されません！）
10. パスワード入力時にこのトークンを貼り付け

---

# ステップ6: Azure Static Web App 作成（約10分）

## 6-1. リソースの作成

1. **Azure Portal** (https://portal.azure.com) にアクセス
2. 左上のハンバーガーメニュー（三本線）→「リソースの作成」
3. 検索ボックスに「**Static Web Apps**」と入力
4. 「Static Web Apps」を選択→「作成」をクリック

## 6-2. 基本設定

### プロジェクトの詳細
1. **サブスクリプション**:
   - 「Azure subscription 1」または「無料試用版」を選択
2. **リソースグループ**:
   - 「新規作成」をクリック
   - 名前: `webapp-rg`
   - 「OK」

### Static Web Appの詳細
1. **名前**: `my-mongodb-webapp`（任意、グローバルで一意な名前）
2. **プランの種類**: **Free** を選択（重要！）
3. **Azure Functions とステージングの API の場所**: East Asia
4. **デプロイの詳細のソース**: **GitHub** を選択

## 6-3. GitHub連携

1. 「GitHubでサインイン」ボタンをクリック
2. GitHubの認証画面が開く
3. 「Authorize AzureAppService」をクリック
4. パスワード入力（必要に応じて）

連携後、以下を選択:
1. **組織**: あなたのGitHubユーザー名
2. **リポジトリ**: `azure-mongodb-webapp`（作成したリポジトリ）
3. **ブランチ**: `main`

## 6-4. ビルドの詳細

1. **ビルドのプリセット**: **Next.js** を選択（重要！）

自動的に以下が入力されます:
- **アプリの場所**: `/`
- **API の場所**: （空欄）
- **出力先**: `.next`

**そのままでOK、変更不要**

## 6-5. 確認と作成

1. 「確認と作成」をクリック
2. 設定内容を確認:
   - プラン: Free
   - ビルドプリセット: Next.js
3. 「作成」をクリック

**デプロイ開始！約2-3分かかります**

## 6-6. デプロイ完了の確認

1. 「デプロイが完了しました」と表示されたら「リソースに移動」
2. **URLをコピー**（例: `https://nice-ocean-123abc.azurestaticapps.net`）
3. このURLは後で使用します

---

# ステップ7: GitHub Secretsの設定（約3分）

Static Web Appの作成時、GitHub Actionsが自動設定されましたが、MongoDB接続情報を追加する必要があります。

## 7-1. GitHub Secretsを開く

1. GitHubリポジトリのページを開く
2. 上部メニューの「**Settings**」タブをクリック
3. 左メニューの「**Secrets and variables**」を展開
4. 「**Actions**」をクリック

## 7-2. MONGODB_URIを追加

1. 「**New repository secret**」ボタンをクリック
2. 入力:
   - **Name**: `MONGODB_URI`
   - **Secret**: MongoDB Atlasの接続文字列を貼り付け
     ```
     mongodb+srv://webappuser:Abc123XyZ@cluster0.xxxxx.mongodb.net/webapp?retryWrites=true&w=majority
     ```
   - **必ず実際の接続文字列に置き換えてください**
3. 「**Add secret**」をクリック

## 7-3. 既存のSecretを確認

`AZURE_STATIC_WEB_APPS_API_TOKEN` が自動作成されていることを確認
- これはAzure Static Web Appsが自動で追加したもの
- 削除しないこと

---

# ステップ8: 再デプロイとテスト（約5分）

## 8-1. GitHub Actionsを再実行

環境変数を追加したので、再デプロイが必要です:

### 方法1: コードを少し変更してプッシュ

```bash
# READMEにコメントを追加（例）
echo "# Deployed to Azure" >> README.md

git add README.md
git commit -m "Add deployment note"
git push
```

### 方法2: GitHub Actionsから手動実行

1. GitHubリポジトリの「**Actions**」タブを開く
2. 左側の「**Azure Static Web Apps CI/CD**」をクリック
3. 右上の「**Run workflow**」→「**Run workflow**」

## 8-2. デプロイ進行状況の確認

1. 「Actions」タブで進行状況を確認
2. ワークフローをクリックして詳細を表示
3. 各ステップが実行される様子を確認（約3-5分）
4. すべてのステップに緑のチェックマークがついたら成功！

## 8-3. 本番環境での動作確認

1. Azure PortalでStatic Web Appリソースを開く
2. 「概要」ページのURLをクリック（例: `https://nice-ocean-123abc.azurestaticapps.net`）
3. ブラウザで以下を確認:
   - ✅ ホームページが表示される
   - ✅ 「アイテム一覧」ボタンが機能する
   - ✅ アイテムを作成できる
   - ✅ アイテムが一覧表示される
   - ✅ アイテムを削除できる

**🎉 すべて動作すれば、デプロイ成功です！**

---

# ステップ9: MongoDB Atlasでデータ確認（オプション）

デプロイ後、実際にデータベースにデータが保存されているか確認できます。

1. MongoDB Atlas (https://cloud.mongodb.com) にログイン
2. 左メニュー「Database」→クラスタの「Browse Collections」
3. データベース `webapp` → コレクション `items`
4. 作成したアイテムが表示される

---

# トラブルシューティング

## エラー: GitHub Actionsが失敗する

### 確認ポイント1: ビルドエラー
```
Actions → 失敗したワークフロー → Build And Deploy
```
エラーメッセージを確認

**よくあるエラー**:
- `MONGODB_URI is not defined` → Secret設定を再確認
- `Build failed` → ローカルで `npm run build` を実行して確認

### 確認ポイント2: Secretが正しく設定されているか
- GitHubの Settings → Secrets and variables → Actions
- `MONGODB_URI` と `AZURE_STATIC_WEB_APPS_API_TOKEN` があるか確認

## エラー: サイトは表示されるがアイテムが作成できない

### 確認ポイント1: MongoDB接続文字列
- パスワードに特殊文字が含まれる場合、URLエンコードが必要
- 例: `p@ssw0rd` → `p%40ssw0rd`

### 確認ポイント2: Network Access
MongoDB Atlas:
1. Network Access
2. `0.0.0.0/0` が許可されているか確認

### 確認ポイント3: ブラウザのコンソール
- F12でデベロッパーツール
- Console タブでエラーを確認

## エラー: git push が失敗する

```
error: failed to push some refs
```

**解決策**: Personal Access Tokenを使用
- パスワード欄にGitHubのパスワードではなくトークンを入力

---

# 完了チェックリスト

すべて完了したか確認しましょう:

- [ ] GitHubアカウント作成
- [ ] GitHubリポジトリ作成
- [ ] MongoDB Atlas アカウント作成
- [ ] MongoDB Atlas 無料クラスタ作成
- [ ] MongoDB 接続文字列取得
- [ ] ローカルでの動作確認成功
- [ ] Azure アカウント作成
- [ ] GitHubにコードプッシュ
- [ ] Azure Static Web App作成
- [ ] GitHub Secretsに MONGODB_URI 追加
- [ ] GitHub Actions デプロイ成功
- [ ] 本番環境でアプリ動作確認

---

# 次のステップ

## カスタムドメインの設定

無料プランでも独自ドメインを設定可能:

1. Azure Portal → Static Web App → カスタムドメイン
2. 「追加」をクリック
3. ドメインを入力
4. DNSプロバイダーでCNAMEレコードを追加

## スケールアップ

トラフィックが増えたら:
- **MongoDB**: M2/M5プラン（$9/月〜）
- **Azure Static Web Apps**: Standardプラン（$9/月）

---

# 月額コスト

現在の構成:
- **MongoDB Atlas M0**: $0
- **Azure Static Web Apps Free**: $0
- **GitHub (Public repo)**: $0

**合計: $0/月** 🎉

---

# サポート

問題が発生した場合:
1. このガイドのトラブルシューティングを確認
2. GitHub Actionsのログを確認
3. MongoDB Atlas と Azure のステータスページを確認

頑張ってください！🚀
