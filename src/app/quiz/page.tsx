"use client";

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';

interface Card {
    id: string;
    question: string;
    answerString: string;
    tag: string;
    category: string;
}

import { useRouter } from 'next/navigation';

export default function QuizPage() {
    const router = useRouter();
    const [cards, setCards] = useState<Card[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);
    const [userAnswer, setUserAnswer] = useState('');
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
        }
    }, [router]);

    useEffect(() => {
        // Fetch cards for today (or default logic from backend)
        api.getQuizz()
            .then((data) => {
                setCards(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleValidation = async (isValid: boolean) => {
        const currentCard = cards[currentIndex];

        // Call API
        try {
            await api.answerCard(currentCard.id, isValid);
        } catch (e) {
            console.error("Failed to submit answer", e);
            // Continue anyway?
        }

        // Go to next
        if (currentIndex < cards.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setShowAnswer(false);
            setUserAnswer('');
        } else {
            setFinished(true);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center dark:text-white">Loading Quiz...</div>;

    if (finished) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 gap-6">
                <h1 className="text-3xl font-bold dark:text-white">Quiz Completed!</h1>
                <p className="text-gray-600 dark:text-gray-300">Great job. You've reviewed all cards for today.</p>
                <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Back to Dashboard
                </Link>
            </div>
        );
    }

    if (cards.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 gap-6">
                <h1 className="text-3xl font-bold dark:text-white">No cards due today</h1>
                <p className="text-gray-600 dark:text-gray-300">You're all caught up!</p>
                <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Back to Dashboard
                </Link>
            </div>
        );
    }

    const currentCard = cards[currentIndex];

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
            <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden min-h-[400px] flex flex-col">

                {/* Header / Progress */}
                <div className="p-4 bg-gray-100 dark:bg-gray-700 flex justify-between items-center text-sm text-gray-500 dark:text-gray-300">
                    <span>Card {currentIndex + 1} of {cards.length}</span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">Category: {currentCard.category}</span>
                </div>

                <div className="flex-1 p-8 flex flex-col items-center justify-center text-center gap-8">

                    {/* Question */}
                    <div>
                        <h2 className="text-sm font-uppercase text-gray-400 font-bold mb-2 tracking-wider">QUESTION</h2>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{currentCard.question}</p>
                    </div>

                    {!showAnswer && (
                        <div className="w-full flex flex-col gap-4">

                            {/* User Answer Input - Optional but encouraged */}
                            <div className="w-full text-left">
                                <label className="block text-sm text-gray-400 mb-1">Your Answer (Optional)</label>
                                <textarea
                                    className="w-full p-4 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white resize-none focus:ring-2 focus:ring-blue-500 outline-none"
                                    rows={3}
                                    placeholder="Type what you think is the answer..."
                                    value={userAnswer}
                                    onChange={(e) => setUserAnswer(e.target.value)}
                                />
                            </div>

                            <button
                                onClick={() => setShowAnswer(true)}
                                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg transform hover:scale-[1.02]"
                            >
                                Show Answer
                            </button>
                        </div>
                    )}

                    {/* Answer & Comparison */}
                    {showAnswer && (
                        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">

                                {/* User's Answer */}
                                <div className="text-left p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase mb-2">Your Answer</h3>
                                    <p className={`text-lg ${userAnswer ? 'text-gray-800 dark:text-gray-200' : 'text-gray-400 italic'}`}>
                                        {userAnswer || "(No answer typed)"}
                                    </p>
                                </div>

                                {/* Correct Answer */}
                                <div className="text-left p-4 bg-green-50 dark:bg-green-900/20 rounded-lg shadow-sm border-l-4 border-green-500">
                                    <h3 className="text-xs font-bold text-green-600 dark:text-green-400 uppercase mb-2">Correct Answer</h3>
                                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                                        {currentCard.answerString}
                                    </p>
                                </div>

                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => handleValidation(false)}
                                    className="flex-1 py-4 bg-red-100 text-red-700 rounded-xl font-bold hover:bg-red-200 transition dark:bg-red-900/30 dark:text-red-300"
                                >
                                    I was wrong
                                </button>
                                <button
                                    onClick={() => handleValidation(true)}
                                    className="flex-1 py-4 bg-green-100 text-green-700 rounded-xl font-bold hover:bg-green-200 transition dark:bg-green-900/30 dark:text-green-300"
                                >
                                    I was right
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </main>
    );
}
