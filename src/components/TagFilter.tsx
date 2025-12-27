"use client";

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

interface TagFilterProps {
    currentFilter: string;
    onFilterChange: (newFilter: string) => void;
}

export default function TagFilter({ currentFilter, onFilterChange }: TagFilterProps) {
    const [availableTags, setAvailableTags] = useState<string[]>([]);

    // Parse current CSV filter into an array
    const selectedTags = currentFilter
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);

    useEffect(() => {
        // Fetch all cards to discover tags
        api.getCards()
            .then((cards) => {
                const tags = new Set<string>();
                cards.forEach((card: any) => {
                    if (card.tag) tags.add(card.tag);
                });
                setAvailableTags(Array.from(tags).sort());
            })
            .catch(console.error);
    }, []);

    const toggleTag = (tag: string) => {
        const isSelected = selectedTags.includes(tag);
        let newTags: string[];

        if (isSelected) {
            newTags = selectedTags.filter(t => t !== tag);
        } else {
            newTags = [...selectedTags, tag];
        }

        onFilterChange(newTags.join(', '));
    };

    if (availableTags.length === 0) return null;

    return (
        <div className="flex flex-wrap gap-2 mb-4">
            {availableTags.map(tag => {
                const isSelected = selectedTags.includes(tag);
                return (
                    <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-3 py-1 text-sm rounded-full border transition-all ${isSelected
                                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
                            }`}
                    >
                        {tag}
                    </button>
                );
            })}
        </div>
    );
}
