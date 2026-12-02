import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">
        Добро пожаловать на сайт
      </h1>
      <p className="text-lg text-gray-600 max-w-md mb-8">
        Это базовая страница приложения на Next.js (App Router). Вы можете
        изменить этот текст в файле app/page.tsx.
      </p>
      <Link
        href="/about"
        className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
      >
        Узнать подробнее
      </Link>
    </main>
  );
}