import React from 'react';

const NavBar = ({ loggedIn = true }) => (
    <nav>
        {loggedIn && (
            <>
                <div className="navlink"><a href="/game">Game</a></div>
                <div className="navlink"><a href="/highscores">Highscores</a></div>                
                <div className="navlink"><a href="/account">Account</a></div>
                <div className="navlink"><a href="/logout">Log out</a></div>

            </>
        )}
    </nav>
);

export default NavBar;