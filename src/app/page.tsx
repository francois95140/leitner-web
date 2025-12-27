"use client";

import { useState, useEffect } from "react";
import CardList from "@/components/CardList";
import CreateCardForm from "@/components/CreateCardForm";
import TagFilter from "@/components/TagFilter";

import Link from "next/link";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);
  const [tagFilter, setTagFilter] = useState("");

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const refreshCards = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-gray-50 dark:bg-gray-900 gap-12">
      <div className="w-full max-w-6xl flex justify-between items-center">
        <div className="text-left">
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">Leitner System</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Manage your cards and learn efficiently.
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition"
        >
          Logout
        </button>
      </div>

      <div className="flex justify-center w-full max-w-6xl mb-8">
        <Link href="/quiz">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
            🚀 Start Today's Quiz
          </button>
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 w-full max-w-6xl items-start">
        <div className="w-full lg:w-1/3 flex flex-col gap-8 justify-center">
          <CreateCardForm onSuccess={refreshCards} />
        </div>

        <div className="w-full lg:w-2/3 flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Your Cards</h2>
            <input
              type="text"
              placeholder="Filter by tags (comma separated)..."
              value={tagFilter}
              onChange={(e) => setTagFilter(e.target.value)}
              className="p-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <TagFilter currentFilter={tagFilter} onFilterChange={setTagFilter} />
          <CardList keyProp={refreshKey} tagProp={tagFilter} />
        </div>
      </div>
    </main>
  );
}
