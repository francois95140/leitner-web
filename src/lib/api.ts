const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export async function fetchAPI(endpoint: string, options: RequestInit = {}) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

    const headers = {
        'Content-Type': 'application/json',
        'Authorization': token || '',
        ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

export const api = {
    getCards: (tagsInput?: string) => {
        if (!tagsInput) return fetchAPI('/cards');
        const tags = tagsInput.split(',').map(t => t.trim()).filter(t => t.length > 0);
        const params = new URLSearchParams();
        tags.forEach(tag => params.append('tags', tag));
        return fetchAPI(`/cards?${params.toString()}`);
    },
    createCard: (data: { question: string; answer: string; tag: string }) =>
        fetchAPI('/cards', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    getQuizz: (date?: string) => {
        const query = date ? `?date=${date}` : '';
        return fetchAPI(`/cards/quizz${query}`);
    },
    answerCard: (cardId: string, isValid: boolean) =>
        fetchAPI(`/cards/${cardId}/answer`, {
            method: 'PATCH',
            body: JSON.stringify({ isValid })
        })
};
