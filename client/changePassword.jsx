import React, { useState } from 'react';

const ChangePassword = () => {
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;

        try {
            const res = await fetch('/changePassword', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            const data = await res.json();
            setMessage(data.message || data.error);
            if (res.ok) form.reset();
        } catch (err) {
            setMessage('Could not reach the server.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Change Password</h2>
            <input type="password" name="oldPass" placeholder="Current password" required />
            <input type="password" name="newPass" placeholder="New password" required />
            <input type="password" name="newPass2" placeholder="Retype new password" required />
            <button type="submit">Change Password</button>
            <p>{message}</p>
        </form>
    );
};

export default ChangePassword;