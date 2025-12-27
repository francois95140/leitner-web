"use client";

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

interface Card {
    id: string;
    question: string;
    answerString: string;
    tag: string;
    category: string;
    nextQuizzDate: string | null;
}

export default function CardList({ keyProp, tagProp }: { keyProp?: number; tagProp?: string }) {
    const [cards, setCards] = useState<Card[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        api.getCards(tagProp)
            .then((data) => {
                setCards(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [keyProp, tagProp]); // Refresh when keyProp or tagProp changes

    if (loading) return <div>Loading cards...</div>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
            {cards.map((card) => (
                <div key={card.id} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-800 rounded-full dark:bg-blue-900 dark:text-blue-100">
                            {card.tag}
                        </span>
                        <span className="text-xs text-gray-400">
                            {card.category}
                        </span>
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">{card.question}</h3>

                    <div className="text-xs text-gray-400">
                        Next: {card.nextQuizzDate ? new Date(card.nextQuizzDate).toLocaleDateString() : 'Never'}
                    </div>
                </div>
            ))}
        </div>
    );
}
