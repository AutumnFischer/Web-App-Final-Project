import React, { useState } from 'react';

const HowToPlay = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="how-to-play">
            <button type="button" onClick={() => setIsOpen(!isOpen)}>
                How to Play {isOpen ? '▲' : '▼'}
            </button>

            {isOpen && (
                <ul>
                    <li>Once you start the game, you can use the spacebar to jump.</li>
                    <li>Jump over the graves. Hitting one makes you lose.</li>
                    <li>Your score climbs as you survive, and the game speeds up after 500.</li>
                    <li>Collecting coins adds 50 points to your score.</li>

                </ul>
            )}
        </section>
    );
};

export default HowToPlay;