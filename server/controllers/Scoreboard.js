const { Account } = require('../models');

//render highscores page
const getHighscorePage = (req, res) => {
    res.render('highscores');
};

//submits score after user loses the game
const submitHighscore = async (req, res) => {
    const score = Number(req.body.score);

    if (!Number.isInteger(score) || score < 0) {
        return res.status(400).json({ error: 'Invalid score' });
    }

    try {
        await Account.updateOne({ _id: req.session.account._id }, { $max: { highScore: score } });
        return res.status(200).json({ message: 'Score received' });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: 'Couldn\'t save score' });
    }
};

//fetches the 10 highest scores
const getHighscores = async (req, res) => {
    try {
        const scores = await Account.find({ highScore: { $gt: 0 } })
            .sort({ highScore: -1 })
            .limit(10)
            .select('username highScore')
            .lean();
        return res.json({ scores });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: 'Couldn\'t load scores' });
    }
};

module.exports = { getHighscores, submitHighscore, getHighscorePage };