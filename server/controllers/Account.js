const models = require('../models');
const Account = models.Account;

const loginPage = (req, res) => {
    return res.render('login');
};

const logout = (req, res) => {
    req.session.destroy();
    return res.redirect('/');
};

const login = (req, res) => {
    const username = req.body.username;
    const pass = req.body.pass;

    if (!username || !pass) {
        return res.status(400).json({ error: 'All fields are required!' });
    }

    return Account.authenticate(username, pass, (err, account) => {
        if (err || !account) {
            return res.status(401).json({ error: 'Wrong username or password!' });
        }

        req.session.account = Account.toAPI(account);
        return res.json({ redirect: '/game' });
    });
};

const signup = async (req, res) => {
    const username = req.body.username;
    const pass = req.body.pass;
    const pass2 = req.body.pass2;

    if (!username || !pass || !pass2) {
        return res.status(400).json({ error: 'All fields are required!' });
    }

    if (pass !== pass2) {
        return res.status(400).json({ error: 'Passwords do not match!' });
    }

    try {
        const hash = await Account.generateHash(pass);
        const newAccount = new Account({ username, password: hash });
        await newAccount.save();

        req.session.account = Account.toAPI(newAccount);
        return res.json({ redirect: '/game' });
    } catch (err) {
        console.log(err);
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Username already in use!' });
        }
        return res.status(500).json({ error: 'An error occurred!' });
    }
};

//allows the user to change the password for their account
const changePassword = (req, res) => {
    const { oldPass, newPass, newPass2 } = req.body;

    if (!oldPass || !newPass || !newPass2) {
        return res.status(400).json({ error: 'All fields are required!' });
    }

    if (newPass !== newPass2) {
        return res.status(400).json({ error: 'New passwords do not match!' });
    }

    return Account.authenticate(req.session.account.username, oldPass, async (err, account) => {
        if (err || !account) {
            return res.status(401).json({ error: 'Current password is wrong!' });
        }

        try {
            account.password = await Account.generateHash(newPass);
            await account.save();
            return res.json({ message: 'Password changed!' });
        } catch (saveErr) {
            console.log(saveErr);
            return res.status(500).json({ error: 'An error occurred!' });
        }
    });
};

const accountPage = (req, res) => res.render('account');

const getAccountInfo = async (req, res) => {
    try {
        const account = await Account.findById(req.session.account._id)
            .select('username highScore')
            .lean();
        return res.json({ account });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: 'Couldn\'t load account' });
    }
};

module.exports = {
    loginPage,
    login,
    logout,
    signup,
    changePassword,
    accountPage,
    getAccountInfo,
};