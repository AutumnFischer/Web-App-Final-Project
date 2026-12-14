import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import NavBar from './navBar.jsx';
import ChangePassword from './changePassword.jsx';

const AccountPage = () => {
    const [account, setAccount] = useState(null);

    useEffect(() => {
        fetch('/getAccount')
            .then((res) => res.json())
            .then((data) => setAccount(data.account))
            .catch((err) => console.log(err));
    }, []);

    return (
        <>
            <NavBar />
            <main>
                <h1>My Account</h1>
                <div className="box">
                    {account && (
                        <p>{account.username}, your high score is {account.highScore}.</p>
                    )}
                    <ChangePassword />
                </div>
            </main>
        </>
    );
};

createRoot(document.getElementById('account')).render(<AccountPage />);