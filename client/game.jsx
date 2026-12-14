import { useEffect, useRef } from 'react';
import { createGame } from './createGame.js';
import React from 'react';
import { createRoot } from 'react-dom/client';
import HowToPlay from './howToPlay.jsx';
import NavBar from './navBar.jsx';

export default function GameCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let game;

    createGame().then((app) => {
      if (cancelled) return app.destroy(true, { children: true });
      game = app;
      containerRef.current.appendChild(app.canvas);
    });

    return () => {
      cancelled = true;
      game?.destroy(true, { children: true });
    };
  }, []);

  return <div ref={containerRef} />;
}

createRoot(document.getElementById('game-root')).render(
  <>
  <header><NavBar /></header>
    <HowToPlay />
    <GameCanvas />
  </>
);