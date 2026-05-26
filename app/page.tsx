export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 font-sans dark:bg-black">
      <main className="mx-auto max-w-2xl">
        {/* タイトルエリア */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-black dark:text-zinc-50">
            キャンプ行程表
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            最高のキャンプの計画を立てよう！
          </p>
        </header>

        {/* 行程リストのプレースホルダー */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            1日目
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300">
              <span className="font-mono font-bold">10:00</span>
              <span>キャンプ場到着</span>
            </li>
            <li className="flex items-center gap-4 text-zinc-700 dark:text-zinc-300">
              <span className="font-mono font-bold">12:00</span>
              <span>昼食（カレー作り）</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
