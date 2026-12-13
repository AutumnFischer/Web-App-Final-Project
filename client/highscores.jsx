import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const HighscoresPage = () => {
    const [scores, setScores] = useState([]);

    useEffect(() => {
        fetch('/getHighscores')
            .then((res) => res.json())
            .then((data) => setScores(data.scores || []))
            .catch((err) => console.log(err));
    }, []);

    return (
        <main className="highscores-page">
            <header>
                <h1>Highscores</h1>
                <button type="button" onClick={() => window.location.assign('/game')}>
                    Back to Game
                </button>
            </header>

            <ol>
                {scores.map((entry) => (
                    <li key={entry._id}>{entry.username}: {entry.highScore}</li>
                ))}
            </ol>
        </main>
    );
};

createRoot(document.getElementById('scoreboard')).render(<HighscoresPage />);