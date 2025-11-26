import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="min-h-screen backdrop-blur-sm bg-white/10 flex flex-col items-center justify-center p-8">
        <main className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold mb-4 text-white drop-shadow-lg">
              タスク管理アプリ
            </h1>
            <p className="text-xl text-white/90 drop-shadow">
              Azure Cosmos DB × Next.js で構築した実用的なタスク管理システム
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/95 backdrop-blur rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-3">📝</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">タスク作成</h3>
              <p className="text-gray-600">
                簡単にタスクを作成・管理できます。優先度や期限の設定も可能。
              </p>
            </div>

            <div className="bg-white/95 backdrop-blur rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">進捗管理</h3>
              <p className="text-gray-600">
                完了・未完了でタスクをフィルタリング。進捗を一目で確認。
              </p>
            </div>

            <div className="bg-white/95 backdrop-blur rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">優先度設定</h3>
              <p className="text-gray-600">
                タスクに優先度を設定して、重要なものから処理できます。
              </p>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur rounded-2xl p-8 shadow-xl mb-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">技術スタック</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <div className="font-semibold text-gray-800">Next.js 16</div>
                  <div className="text-sm text-gray-600">App Router + TypeScript</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎨</span>
                <div>
                  <div className="font-semibold text-gray-800">Tailwind CSS v4</div>
                  <div className="text-sm text-gray-600">モダンなUIデザイン</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🗄️</span>
                <div>
                  <div className="font-semibold text-gray-800">Azure Cosmos DB</div>
                  <div className="text-sm text-gray-600">MongoDB互換データベース</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">☁️</span>
                <div>
                  <div className="font-semibold text-gray-800">Azure Static Web Apps</div>
                  <div className="text-sm text-gray-600">無料ホスティング</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Link
              href="/tasks"
              className="bg-white hover:bg-gray-100 text-indigo-600 font-bold text-xl py-4 px-12 rounded-full shadow-2xl transition-all hover:scale-105 inline-flex items-center gap-3"
            >
              <span>タスク管理を始める</span>
              <span className="text-2xl">→</span>
            </Link>
          </div>

          <div className="mt-12 text-center text-white/80 text-sm">
            <p>💰 月額コスト: $0 (無料枠内で運用可能)</p>
          </div>
        </main>
      </div>
    </div>
  );
}
