import React from 'react';

interface Props {
    correct: boolean;
    explanation?: string;
}

export default function FeedbackCard({ correct, explanation }: Props) {
    return (
        <div
            className={`p-4 rounded-xl mt-4 text-center ${correct ? 'bg-green-600/40 text-green-200' : 'bg-red-600/40 text-red-200'
                }`}
        >
            {correct ? (
                <p>✅ ¡Correcto! Sigue así.</p>
            ) : (
                <>
                    <p>❌ Respuesta incorrecta.</p>
                    {explanation && <p className="mt-2 text-sm italic">{explanation}</p>}
                </>
            )}
        </div>
    );
}
