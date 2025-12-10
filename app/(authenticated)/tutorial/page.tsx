'use client';

import { useState } from 'react';
import type { Question } from '@/lib/gemini';

export default function Tutorial() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSolution, setShowSolution] = useState<Record<number, boolean>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const topic = formData.get('topic') as string;

    try {
      const response = await fetch('/api/tutorial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        alert(data.error || 'Failed to generate tutorial');
        return;
      }

      setQuestions(data.questions);
      setShowSolution({});
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Learn by Doing</h1>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <input
          name="topic"
          placeholder="Enter a topic to learn (e.g., React Hooks, Python Lists)..."
          className="w-full px-4 py-2 border rounded mb-4"
          required
        />
        <button 
          type="submit" 
          disabled={loading}
          className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 disabled:bg-gray-400"
        >
          {loading ? 'Generating...' : 'Generate Questions'}
        </button>
      </form>

      {questions.length > 0 && (
        <div className="space-y-6">
          {questions.map((q) => (
            <div key={q.id} className="border rounded p-4">
              <h3 className="font-bold mb-2">Question {q.id}</h3>
              <p className="mb-4">{q.question}</p>
              <button
                onClick={() => setShowSolution(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                className="text-blue-600 hover:underline mb-2"
              >
                {showSolution[q.id] ? 'Hide Solution' : 'Show Solution'}
              </button>
              {showSolution[q.id] && (
                <div className="mt-2 p-4 bg-gray-100 rounded">
                  <p className="whitespace-pre-wrap text-gray-900">{q.solution}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
