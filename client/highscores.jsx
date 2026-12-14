import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ChangePassword from './changePassword.jsx';
import NavBar from './navBar.jsx';

const HighscoresPage = () => {
    const [scores, setScores] = useState([]);

    useEffect(() => {
        fetch('/getHighscores')
            .then((res) => res.json())
            .then((data) => setScores(data.scores || []))
            .catch((err) => console.log(err));
    }, []);

    return (
        <>
            <NavBar />
            <main className="highscores-page">
                <h1>Highscores</h1>
                <ol>
                    {scores.map((entry) => (
                        <li key={entry._id}>{entry.username}: {entry.highScore}</li>
                    ))}
                </ol>
            </main>
        </>
    );
};

createRoot(document.getElementById('scoreboard')).render(<HighscoresPage />);