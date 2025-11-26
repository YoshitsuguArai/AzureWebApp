import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <main className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Azure + MongoDB Web App
        </h1>

        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">構成</h2>
          <ul className="space-y-2">
            <li>✅ Next.js 15 (App Router)</li>
            <li>✅ TypeScript</li>
            <li>✅ Tailwind CSS</li>
            <li>✅ MongoDB Atlas (無料)</li>
            <li>✅ Azure Static Web Apps (無料)</li>
          </ul>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">月額コスト</h2>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            $0
          </p>
          <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">
            無料枠内で運用可能
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Link
            href="/items"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            アイテム一覧
          </Link>
        </div>
      </main>
    </div>
  );
}
